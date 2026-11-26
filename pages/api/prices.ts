import type { NextApiRequest, NextApiResponse } from 'next';

export interface ApiPricesResponse {
  BTC: number;
  ETH: number;
  SOL: number;
  TON: number;
  USDT: number;
  USDC: number;
  updatedAt: number;
  source: string;
}

let cachedPrices: ApiPricesResponse = {
  BTC: 60100,
  ETH: 1690,
  SOL: 70,
  TON: 0.967,
  USDT: 1.0,
  USDC: 1.0,
  updatedAt: 0,
  source: 'static',
};

const CACHE_TTL_MS = 10 * 1000; // 10 seconds live cache

/**
 * Dedicated fetcher for real Toncoin (The Open Network) price.
 * Tries TonAPI -> DeDust -> CoinGecko.
 */
async function fetchLiveTonPrice(): Promise<number | null> {
  // 1. TonAPI (Official TON Foundation API)
  try {
    const res = await fetch('https://tonapi.io/v2/rates?tokens=ton&currencies=usd', {
      signal: AbortSignal.timeout(3000),
      headers: { 'User-Agent': 'Getgems-Swap/1.0' },
    });
    if (res.ok) {
      const json = await res.json();
      const p = json?.rates?.TON?.prices?.USD;
      if (typeof p === 'number' && p > 0) return p;
    }
  } catch {
    // continue to next source
  }

  // 2. DeDust DEX API
  try {
    const res = await fetch('https://api.dedust.io/v2/prices', {
      signal: AbortSignal.timeout(3000),
      headers: { 'User-Agent': 'Getgems-Swap/1.0' },
    });
    if (res.ok) {
      const list = (await res.json()) as Array<{ symbol?: string; price?: number }>;
      if (Array.isArray(list)) {
        const tonItem = list.find((item) => item.symbol === 'TON');
        if (tonItem && typeof tonItem.price === 'number' && tonItem.price > 0) {
          return tonItem.price;
        }
      }
    }
  } catch {
    // continue to next source
  }

  // 3. CoinGecko simple price
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=the-open-network&vs_currencies=usd',
      { signal: AbortSignal.timeout(3000) }
    );
    if (res.ok) {
      const json = await res.json();
      const p = json?.['the-open-network']?.usd;
      if (typeof p === 'number' && p > 0) return p;
    }
  } catch {
    // ignore
  }

  return null;
}

/**
 * Fetch major market coins (BTC, ETH, SOL) from Binance or Coinbase or CoinGecko.
 * NOTE: Binance symbol 'TONUSDT' is Tokamak Network, so we never query TON from Binance.
 */
async function fetchMajorPrices(): Promise<{ BTC?: number; ETH?: number; SOL?: number; USDT?: number; USDC?: number }> {
  const result: { BTC?: number; ETH?: number; SOL?: number; USDT?: number; USDC?: number } = {
    USDT: 1.0,
    USDC: 1.0,
  };

  // Attempt 1: Binance for BTC, ETH, SOL
  try {
    const symbols = encodeURIComponent(JSON.stringify(['BTCUSDT', 'ETHUSDT', 'SOLUSDT']));
    const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbols=${symbols}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const data = (await res.json()) as Array<{ symbol: string; price: string }>;
      if (Array.isArray(data)) {
        for (const item of data) {
          const val = parseFloat(item.price);
          if (!Number.isNaN(val) && val > 0) {
            if (item.symbol === 'BTCUSDT') result.BTC = val;
            if (item.symbol === 'ETHUSDT') result.ETH = val;
            if (item.symbol === 'SOLUSDT') result.SOL = val;
          }
        }
        if (result.BTC && result.ETH && result.SOL) return result;
      }
    }
  } catch {
    // Fall back to Coinbase
  }

  // Attempt 2: Coinbase
  try {
    const fetchCoinbase = async (pair: string): Promise<number | null> => {
      try {
        const r = await fetch(`https://api.exchange.coinbase.com/products/${pair}/ticker`, {
          signal: AbortSignal.timeout(2500),
          headers: { 'User-Agent': 'Getgems-Price-Feed' },
        });
        if (r.ok) {
          const json = await r.json();
          const p = parseFloat(json.price);
          return Number.isFinite(p) && p > 0 ? p : null;
        }
      } catch {
        // ignore
      }
      return null;
    };

    const [btc, eth, sol] = await Promise.all([
      fetchCoinbase('BTC-USD'),
      fetchCoinbase('ETH-USD'),
      fetchCoinbase('SOL-USD'),
    ]);

    if (btc) result.BTC = btc;
    if (eth) result.ETH = eth;
    if (sol) result.SOL = sol;

    if (result.BTC && result.ETH && result.SOL) return result;
  } catch {
    // Fall back to CoinGecko
  }

  // Attempt 3: CoinGecko
  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,tether,usd-coin&vs_currencies=usd',
      { signal: AbortSignal.timeout(3000) }
    );
    if (res.ok) {
      const json = await res.json();
      if (json.bitcoin?.usd) result.BTC = json.bitcoin.usd;
      if (json.ethereum?.usd) result.ETH = json.ethereum.usd;
      if (json.solana?.usd) result.SOL = json.solana.usd;
      if (json.tether?.usd) result.USDT = json.tether.usd;
      if (json['usd-coin']?.usd) result.USDC = json['usd-coin'].usd;
    }
  } catch {
    // ignore
  }

  return result;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<ApiPricesResponse>) {
  res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=20');

  const now = Date.now();
  if (now - cachedPrices.updatedAt < CACHE_TTL_MS && cachedPrices.updatedAt > 0) {
    return res.status(200).json(cachedPrices);
  }

  // Fetch TON and major coins in parallel
  const [tonResult, majorResult] = await Promise.allSettled([
    fetchLiveTonPrice(),
    fetchMajorPrices(),
  ]);

  const liveTon = tonResult.status === 'fulfilled' ? tonResult.value : null;
  const majorPrices = majorResult.status === 'fulfilled' ? majorResult.value : {};

  const nextPrices: ApiPricesResponse = {
    BTC: majorPrices.BTC ?? cachedPrices.BTC,
    ETH: majorPrices.ETH ?? cachedPrices.ETH,
    SOL: majorPrices.SOL ?? cachedPrices.SOL,
    TON: liveTon ?? cachedPrices.TON,
    USDT: majorPrices.USDT ?? 1.0,
    USDC: majorPrices.USDC ?? 1.0,
    updatedAt: now,
    source: liveTon ? 'tonapi+exchanges' : cachedPrices.source,
  };

  cachedPrices = nextPrices;
  return res.status(200).json(cachedPrices);
}
