import { DESTINATION_TON_TOKEN } from './tokens';
import { PriceMap, SwapQuote, SwapToken } from './types';

export const FLAT_FEE_USD = 3.0;

/**
 * Resilient static fallback prices (USD) if all live APIs are unreachable or offline.
 */
export const STATIC_FALLBACK_PRICES: PriceMap = {
  BTC: 60100.0,
  ETH: 1690.0,
  SOL: 70.0,
  USDT: 1.0,
  USDC: 1.0,
  TON: 0.967,
};

// In-memory cache for live prices
interface PriceCache {
  prices: PriceMap;
  timestamp: number;
}

let cachedPrices: PriceCache = {
  prices: { ...STATIC_FALLBACK_PRICES },
  timestamp: 0,
};

const CACHE_TTL_MS = 15 * 1000; // 15 seconds live cache

/**
 * Synchronously returns current cached or fallback prices.
 */
export function getCurrentPrices(): PriceMap {
  return { ...cachedPrices.prices };
}

/**
 * Normalizes symbol to standard uppercase (e.g. 'eth' -> 'ETH').
 */
export function normalizeSymbol(symbol: string): string {
  return symbol.trim().toUpperCase();
}

/**
 * Retrieves the USD price of a symbol, falling back to static rates if unknown.
 */
export function getCoinPriceUsd(symbol: string, prices?: PriceMap): number {
  const norm = normalizeSymbol(symbol);
  if (prices && typeof prices[norm] === 'number' && prices[norm] > 0) {
    return prices[norm];
  }
  if (typeof cachedPrices.prices[norm] === 'number' && cachedPrices.prices[norm] > 0) {
    return cachedPrices.prices[norm];
  }
  return STATIC_FALLBACK_PRICES[norm] ?? 1.0;
}

/**
 * Fetches live ticker prices with Next.js API / Binance / Coinbase / CoinGecko fallbacks.
 * Uses 15-second in-memory caching and guaranteed static fallback rates so quotes never fail.
 */
export function fetchLivePrices(forceRefresh = false): Promise<PriceMap> {
  const now = Date.now();
  if (!forceRefresh && now - cachedPrices.timestamp < CACHE_TTL_MS && cachedPrices.timestamp > 0) {
    return Promise.resolve({ ...cachedPrices.prices });
  }

  return (async () => {
    // Attempt 0: Internal Next.js API proxy (/api/prices) - immune to browser CORS
    try {
      if (typeof window !== 'undefined') {
        const res = await fetch('/api/prices', { signal: AbortSignal.timeout(3500) });
        if (res.ok) {
          const data = (await res.json()) as PriceMap;
          if (data && typeof data.TON === 'number' && data.TON > 0) {
            cachedPrices = { prices: { ...data }, timestamp: now };
            return { ...data };
          }
        }
      }
    } catch {
      // Fall through to direct fetch
    }

    // Attempt 1: TonAPI for TON specifically, and Binance for BTC, ETH, SOL
    try {
      const tonPromise = fetch('https://tonapi.io/v2/rates?tokens=ton&currencies=usd', {
        signal: AbortSignal.timeout(3000),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => j?.rates?.TON?.prices?.USD ?? null)
        .catch(() => null);

      const symbolsQuery = encodeURIComponent(
        JSON.stringify(['BTCUSDT', 'ETHUSDT', 'SOLUSDT'])
      );
      const binancePromise = fetch(
        `https://api.binance.com/api/v3/ticker/price?symbols=${symbolsQuery}`,
        { signal: AbortSignal.timeout(3000) }
      )
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null);

      const [tonRate, binanceData] = await Promise.all([tonPromise, binancePromise]);

      if (tonRate || (Array.isArray(binanceData) && binanceData.length > 0)) {
        const newPrices: PriceMap = {
          ...cachedPrices.prices,
          USDT: 1.0,
          USDC: 1.0,
        };

        if (typeof tonRate === 'number' && tonRate > 0) {
          newPrices.TON = tonRate;
        }

        if (Array.isArray(binanceData)) {
          for (const item of binanceData) {
            const price = parseFloat(item.price);
            if (!Number.isNaN(price) && price > 0) {
              if (item.symbol === 'BTCUSDT') newPrices.BTC = price;
              if (item.symbol === 'ETHUSDT') newPrices.ETH = price;
              if (item.symbol === 'SOLUSDT') newPrices.SOL = price;
            }
          }
        }

        cachedPrices = { prices: newPrices, timestamp: now };
        return { ...newPrices };
      }
    } catch {
      // Fall through to CoinGecko
    }

    // Attempt 2: CoinGecko simple price fallback
    try {
      const ids = 'bitcoin,ethereum,solana,the-open-network,tether,usd-coin';
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`,
        { signal: AbortSignal.timeout(3000) }
      );

      if (res.ok) {
        const data = (await res.json()) as Record<string, { usd?: number }>;
        const newPrices: PriceMap = {
          BTC: data.bitcoin?.usd ?? cachedPrices.prices.BTC ?? STATIC_FALLBACK_PRICES.BTC,
          ETH: data.ethereum?.usd ?? cachedPrices.prices.ETH ?? STATIC_FALLBACK_PRICES.ETH,
          SOL: data.solana?.usd ?? cachedPrices.prices.SOL ?? STATIC_FALLBACK_PRICES.SOL,
          TON: data['the-open-network']?.usd ?? cachedPrices.prices.TON ?? STATIC_FALLBACK_PRICES.TON,
          USDT: data.tether?.usd ?? 1.0,
          USDC: data['usd-coin']?.usd ?? 1.0,
        };

        cachedPrices = { prices: newPrices, timestamp: now };
        return { ...newPrices };
      }
    } catch {
      // CoinGecko also unavailable
    }

    // Attempt 3: Keep existing cached prices if previously fetched, otherwise static rates
    if (cachedPrices.timestamp === 0) {
      cachedPrices = { prices: { ...STATIC_FALLBACK_PRICES }, timestamp: now };
    }

    return { ...cachedPrices.prices };
  })();
}

/**
 * Calculates the minimum source coin amount required so that Gross USD exceeds the $3.00 flat fee.
 */
export function calculateMinAmountRequired(
  token: SwapToken,
  prices?: PriceMap
): number {
  const price = getCoinPriceUsd(token.symbol, prices);
  if (price <= 0) return 0;

  // We require Gross USD > $3.00, targeting at least $3.01
  const targetUsd = FLAT_FEE_USD + 0.01;
  const rawMin = targetUsd / price;

  // Round up to appropriate decimal precision
  if (price > 10000) {
    // e.g. BTC: 8 decimals
    return Math.ceil(rawMin * 100_000_000) / 100_000_000;
  }
  if (price > 500) {
    // e.g. ETH: 6 decimals
    return Math.ceil(rawMin * 1_000_000) / 1_000_000;
  }
  if (price > 10) {
    // e.g. SOL: 4 decimals
    return Math.ceil(rawMin * 10_000) / 10_000;
  }
  // Stablecoins or lower-priced tokens: 2 decimals
  return Math.ceil(rawMin * 100) / 100;
}

/**
 * Formats exchange rate between source coin and TON.
 * e.g. "1 ETH ≈ 600.00 TON" or "1 USDT ≈ 0.1818 TON"
 */
export function formatExchangeRate(
  fromSymbol: string,
  fromPriceUsd: number,
  tonPriceUsd: number
): string {
  if (tonPriceUsd <= 0) return `1 ${fromSymbol} ≈ 0 TON`;

  const rate = fromPriceUsd / tonPriceUsd;
  let formattedRate: string;

  if (rate >= 1000) {
    formattedRate = rate.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  } else if (rate >= 1) {
    formattedRate = rate.toFixed(2);
  } else if (rate >= 0.01) {
    formattedRate = rate.toFixed(4);
  } else {
    formattedRate = rate.toFixed(6);
  }

  return `1 ${fromSymbol} ≈ ${formattedRate} TON`;
}

/**
 * Pure math calculation implementing the exact $3.00 flat fee formula:
 * - Gross USD = From Amount * From Coin Price
 * - Net USD = max(0, Gross USD - 3.00)
 * - Receive TON = Net USD / TON Price
 * - Validation: Gross USD must exceed $3.00.
 */
export function calculateSwapQuote(params: {
  fromToken: SwapToken;
  toToken?: SwapToken;
  fromAmount: number;
  prices?: PriceMap;
}): SwapQuote {
  const { fromToken, toToken = DESTINATION_TON_TOKEN, fromAmount, prices } = params;

  const fromPriceUsd = getCoinPriceUsd(fromToken.symbol, prices);
  const tonPriceUsd = getCoinPriceUsd('TON', prices);

  const safeAmount = Number.isFinite(fromAmount) && fromAmount > 0 ? fromAmount : 0;
  const grossUsd = Number((safeAmount * fromPriceUsd).toFixed(2));
  const feeUsd = FLAT_FEE_USD;
  const netUsd = Number(Math.max(0, grossUsd - feeUsd).toFixed(2));

  const minAmountRequired = calculateMinAmountRequired(fromToken, prices);
  const rateFormatted = formatExchangeRate(fromToken.symbol, fromPriceUsd, tonPriceUsd);

  let isValid = true;
  let error: string | undefined;

  if (safeAmount <= 0) {
    isValid = false;
    error = 'Please enter an amount to swap';
  } else if (grossUsd <= feeUsd) {
    isValid = false;
    error = 'Minimum swap amount must exceed $3.00 fee';
  }

  // Receive TON = Net USD / TON Price (0 if invalid or Gross USD <= 3.00)
  let receiveTonAmount = 0;
  if (isValid && tonPriceUsd > 0 && netUsd > 0) {
    receiveTonAmount = Number((netUsd / tonPriceUsd).toFixed(6));
  }

  return {
    fromToken,
    toToken,
    fromAmount: safeAmount,
    grossUsd,
    feeUsd,
    netUsd,
    receiveTonAmount,
    fromPriceUsd,
    tonPriceUsd,
    rateFormatted,
    minAmountRequired,
    isValid,
    error,
    timestamp: Date.now(),
  };
}

/**
 * Format currency for USD display.
 */
export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
