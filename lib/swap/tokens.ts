import { SwapToken } from './types';

// Helper to encode SVG into Data URI
function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const ICONS = {
  BTC: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#F7931A"/>
      <path fill="#FFF" d="M22.3 13.7c.3-2.1-1.3-3.2-3.5-3.9l.7-2.9-1.8-.4-.7 2.8c-.5-.1-1-.2-1.5-.3l.7-2.8-1.8-.4-.7 2.9c-.4-.1-.8-.2-1.1-.3l-2.4-.6-.5 1.9s1.3.3 1.3.3c.7.2.9.7.8 1.1l-.8 3.3c0 .1.1.2.2.2l-.2-.1-1.2 4.7c-.1.2-.3.6-.8.4 0 0-1.3-.3-1.3-.3l-.9 2.1 2.3.6c.4.1.8.2 1.3.3l-.7 3 1.8.4.7-2.9c.5.1 1 .2 1.5.3l-.7 2.9 1.8.4.7-2.9c3 .6 5.3.3 6.2-2.4.8-2.1 0-3.4-1.6-4.2 1.1-.3 2-1 2.2-2.5zm-3.9 5.3c-.6 2.2-4.4 1-5.6.7l1-4c1.2.3 5.2.9 4.6 3.3zm.5-5.4c-.5 2-3.7.9-4.7.7l.9-3.7c1 .2 4.3.7 3.8 3z"/>
    </svg>
  `),
  ETH: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#627EEA"/>
      <path fill="#FFF" fill-opacity=".6" d="M16 4v8.9l7.5 3.4L16 4z"/>
      <path fill="#FFF" d="M16 4L8.5 16.3l7.5-3.4V4z"/>
      <path fill="#FFF" fill-opacity=".6" d="M16 21.9v6.1l7.5-10.4L16 21.9z"/>
      <path fill="#FFF" d="M16 28v-6.1L8.5 17.6 16 28z"/>
      <path fill="#FFF" fill-opacity=".2" d="M16 20.5l7.5-4.2L16 12.9v7.6z"/>
      <path fill="#FFF" fill-opacity=".6" d="M8.5 16.3l7.5 4.2v-7.6l-7.5 3.4z"/>
    </svg>
  `),
  SOL: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#141414"/>
      <path fill="url(#solG1)" d="M7.4 21.4c.2-.2.4-.3.7-.3h14.5c.5 0 .8.6.5 1l-2.4 2.4c-.2.2-.4.3-.7.3H5.5c-.5 0-.8-.6-.5-1l2.4-2.4z"/>
      <path fill="url(#solG2)" d="M7.4 7.2c.2-.2.4-.3.7-.3h14.5c.5 0 .8.6.5 1l-2.4 2.4c-.2.2-.4.3-.7.3H5.5c-.5 0-.8-.6-.5-1l2.4-2.4z"/>
      <path fill="url(#solG3)" d="M22.6 14.3c-.2-.2-.4-.3-.7-.3H7.4c-.5 0-.8.6-.5 1l2.4 2.4c.2.2.4.3.7.3h14.5c.5 0 .8-.6.5-1l-2.4-2.4z"/>
      <defs>
        <linearGradient id="solG1" x1="5" y1="23" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop stop-color="#00FFA3"/><stop offset="1" stop-color="#DC1FFF"/>
        </linearGradient>
        <linearGradient id="solG2" x1="5" y1="8" x2="23" y2="8" gradientUnits="userSpaceOnUse">
          <stop stop-color="#00FFA3"/><stop offset="1" stop-color="#DC1FFF"/>
        </linearGradient>
        <linearGradient id="solG3" x1="7" y1="15" x2="25" y2="15" gradientUnits="userSpaceOnUse">
          <stop stop-color="#DC1FFF"/><stop offset="1" stop-color="#00FFA3"/>
        </linearGradient>
      </defs>
    </svg>
  `),
  USDT: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#26A17B"/>
      <path fill="#FFF" d="M17.9 14.6v-2.3h4.6V9.8H9.5v2.5h4.6v2.3c-4.4.2-7.7 1.1-7.7 2.2 0 1.1 3.3 2 7.7 2.2v5.4h3.8V19c4.4-.2 7.7-1.1 7.7-2.2 0-1.1-3.3-2-7.7-2.2zm0 3.7c-3.7 0-6.1-.7-6.1-1.5s2.4-1.5 6.1-1.5 6.1.7 6.1 1.5-2.4 1.5-6.1 1.5z"/>
    </svg>
  `),
  USDC: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#2775CA"/>
      <path fill="#FFF" d="M16 6C10.5 6 6 10.5 6 16s4.5 10 10 10 10-4.5 10-10S21.5 6 16 6zm.8 17.5v-1.6c-2.4-.2-3.8-1.5-3.9-3.2h2.4c.1 1 1 1.6 2.3 1.6 1.4 0 2.2-.7 2.2-1.7 0-1-.8-1.4-2.5-1.9-2.5-.7-4.1-1.6-4.1-3.7 0-1.7 1.4-3 3.6-3.2V8.2h1.6v1.6c2.1.2 3.5 1.4 3.6 3h-2.3c-.1-.8-.8-1.4-2-1.4-1.2 0-2 .6-2 1.5 0 .9.8 1.4 2.5 1.8 2.6.7 4.1 1.6 4.1 3.7 0 1.8-1.4 3.1-3.6 3.3v1.6h-1.6z"/>
    </svg>
  `),
  TON: svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="#0088CC"/>
      <path fill="#FFF" d="M16 7L7 13.5l9 12 9-12L16 7zm0 2.8l6.3 4.5-6.3 3.6-6.3-3.6L16 9.8zm-7 5.7l5.8 3.3v6.7L9 15.5zm8.2 10v-6.7l5.8-3.3-5.8 10z"/>
    </svg>
  `),
};

// Exact deposit addresses specified in requirements (maskable via environment variables)
export const DEPOSIT_ADDRESSES = {
  EVM: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_EVM || '0x0000000000000000000000000000000000000000',
  ETH: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_ETH || process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_EVM || '0x0000000000000000000000000000000000000000',
  BNB: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_BNB || process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_EVM || '0x0000000000000000000000000000000000000000',
  POLYGON: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_POLYGON || process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_EVM || '0x0000000000000000000000000000000000000000',
  BTC: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_BTC || 'bc1q00000000000000000000000000000000000000',
  SOL: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_SOL || '11111111111111111111111111111111111111111111',
  TRX: process.env.NEXT_PUBLIC_DEPOSIT_ADDRESS_TRX || 'T111111111111111111111111111111111',
} as const;

/**
 * All 13 strictly supported source options in the "From" selector.
 */
export const SUPPORTED_FROM_TOKENS: SwapToken[] = [
  // 1. ETH on Ethereum
  {
    id: 'eth-ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    network: 'ethereum',
    networkName: 'Ethereum',
    networkBadge: 'ERC-20',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 18,
    icon: ICONS.ETH,
    estimatedTime: '7–10 min',
    explorerUrl: `https://etherscan.io/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 2. BTC on Bitcoin
  {
    id: 'btc-bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    network: 'bitcoin',
    networkName: 'Bitcoin',
    networkBadge: 'BTC',
    chainType: 'bitcoin',
    depositAddress: DEPOSIT_ADDRESSES.BTC,
    decimals: 8,
    icon: ICONS.BTC,
    estimatedTime: '10–20 min',
    explorerUrl: `https://mempool.space/address/${DEPOSIT_ADDRESSES.BTC}`,
  },
  // 3. SOL on Solana
  {
    id: 'sol-solana',
    symbol: 'SOL',
    name: 'Solana',
    network: 'solana',
    networkName: 'Solana',
    networkBadge: 'SOL',
    chainType: 'solana',
    depositAddress: DEPOSIT_ADDRESSES.SOL,
    decimals: 9,
    icon: ICONS.SOL,
    estimatedTime: '2–5 min',
    explorerUrl: `https://solscan.io/account/${DEPOSIT_ADDRESSES.SOL}`,
  },
  // 4. USDT on Ethereum
  {
    id: 'usdt-ethereum',
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'ethereum',
    networkName: 'Ethereum',
    networkBadge: 'ERC-20',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 6,
    icon: ICONS.USDT,
    estimatedTime: '7–10 min',
    explorerUrl: `https://etherscan.io/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 5. USDT on BNB Smart Chain
  {
    id: 'usdt-bsc',
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'bsc',
    networkName: 'BNB Smart Chain',
    networkBadge: 'BEP-20',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 18,
    icon: ICONS.USDT,
    estimatedTime: '3–5 min',
    explorerUrl: `https://bscscan.com/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 6. USDT on Solana
  {
    id: 'usdt-solana',
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'solana',
    networkName: 'Solana',
    networkBadge: 'SOL',
    chainType: 'solana',
    depositAddress: DEPOSIT_ADDRESSES.SOL,
    decimals: 6,
    icon: ICONS.USDT,
    estimatedTime: '2–5 min',
    explorerUrl: `https://solscan.io/account/${DEPOSIT_ADDRESSES.SOL}`,
  },
  // 7. USDT on Polygon
  {
    id: 'usdt-polygon',
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'polygon',
    networkName: 'Polygon',
    networkBadge: 'Polygon',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 6,
    icon: ICONS.USDT,
    estimatedTime: '3–5 min',
    explorerUrl: `https://polygonscan.com/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 8. USDT on Tron
  {
    id: 'usdt-tron',
    symbol: 'USDT',
    name: 'Tether USD',
    network: 'tron',
    networkName: 'Tron',
    networkBadge: 'TRC-20',
    chainType: 'tron',
    depositAddress: DEPOSIT_ADDRESSES.TRX,
    decimals: 6,
    icon: ICONS.USDT,
    estimatedTime: '2–4 min',
    explorerUrl: `https://tronscan.org/#/address/${DEPOSIT_ADDRESSES.TRX}`,
  },
  // 9. USDC on Ethereum
  {
    id: 'usdc-ethereum',
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'ethereum',
    networkName: 'Ethereum',
    networkBadge: 'ERC-20',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 6,
    icon: ICONS.USDC,
    estimatedTime: '7–10 min',
    explorerUrl: `https://etherscan.io/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 10. USDC on BNB Smart Chain
  {
    id: 'usdc-bsc',
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'bsc',
    networkName: 'BNB Smart Chain',
    networkBadge: 'BEP-20',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 18,
    icon: ICONS.USDC,
    estimatedTime: '3–5 min',
    explorerUrl: `https://bscscan.com/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 11. USDC on Solana
  {
    id: 'usdc-solana',
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'solana',
    networkName: 'Solana',
    networkBadge: 'SOL',
    chainType: 'solana',
    depositAddress: DEPOSIT_ADDRESSES.SOL,
    decimals: 6,
    icon: ICONS.USDC,
    estimatedTime: '2–5 min',
    explorerUrl: `https://solscan.io/account/${DEPOSIT_ADDRESSES.SOL}`,
  },
  // 12. USDC on Polygon
  {
    id: 'usdc-polygon',
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'polygon',
    networkName: 'Polygon',
    networkBadge: 'Polygon',
    chainType: 'evm',
    depositAddress: DEPOSIT_ADDRESSES.EVM,
    decimals: 6,
    icon: ICONS.USDC,
    estimatedTime: '3–5 min',
    explorerUrl: `https://polygonscan.com/address/${DEPOSIT_ADDRESSES.EVM}`,
  },
  // 13. USDC on Tron
  {
    id: 'usdc-tron',
    symbol: 'USDC',
    name: 'USD Coin',
    network: 'tron',
    networkName: 'Tron',
    networkBadge: 'TRC-20',
    chainType: 'tron',
    depositAddress: DEPOSIT_ADDRESSES.TRX,
    decimals: 6,
    icon: ICONS.USDC,
    estimatedTime: '2–4 min',
    explorerUrl: `https://tronscan.org/#/address/${DEPOSIT_ADDRESSES.TRX}`,
  },
];

/**
 * Locked destination asset: Toncoin on TON Network.
 */
export const DESTINATION_TON_TOKEN: SwapToken = {
  id: 'ton-ton',
  symbol: 'TON',
  name: 'Toncoin',
  network: 'ton',
  networkName: 'The Open Network',
  networkBadge: 'TON',
  chainType: 'ton',
  depositAddress: '', // Provided dynamically by user or recipient
  decimals: 9,
  icon: ICONS.TON,
  estimatedTime: '1–3 min',
  explorerUrl: 'https://tonviewer.com',
};

/**
 * Retrieve a token by its unique ID.
 */
export function getTokenById(id: string): SwapToken | undefined {
  if (id === DESTINATION_TON_TOKEN.id) return DESTINATION_TON_TOKEN;
  return SUPPORTED_FROM_TOKENS.find((t) => t.id === id);
}

/**
 * Retrieve all tokens matching a specific symbol (e.g. all USDT options across chains).
 */
export function getTokensBySymbol(symbol: string): SwapToken[] {
  const upper = symbol.toUpperCase();
  if (upper === 'TON') return [DESTINATION_TON_TOKEN];
  return SUPPORTED_FROM_TOKENS.filter((t) => t.symbol.toUpperCase() === upper);
}

/**
 * Retrieve default initial source token (e.g. USDT on TRON or ETH on Ethereum).
 */
export function getDefaultFromToken(): SwapToken {
  return SUPPORTED_FROM_TOKENS[0]; // ETH on Ethereum
}
