/**
 * Type definitions for the Getgems Swap Crypto module.
 */

export type NetworkType =
  | 'ethereum'
  | 'bitcoin'
  | 'solana'
  | 'bsc'
  | 'polygon'
  | 'tron'
  | 'ton';

export type ChainType = 'evm' | 'bitcoin' | 'solana' | 'tron' | 'ton';

export type OrderStatus =
  | 'awaiting_deposit'
  | 'confirming'
  | 'sending_ton'
  | 'completed'
  | 'expired';

export interface SwapToken {
  /** Unique token identifier, e.g. 'eth-ethereum', 'usdt-tron' */
  id: string;
  /** Coin symbol, e.g. 'ETH', 'BTC', 'USDT', 'USDC', 'TON' */
  symbol: string;
  /** Display name, e.g. 'Ethereum', 'Tether USD' */
  name: string;
  /** Underlying network id */
  network: NetworkType;
  /** Human-readable network label, e.g. 'BNB Smart Chain' */
  networkName: string;
  /** Network badge text, e.g. 'ERC-20', 'BEP-20', 'TRC-20', 'SOL', 'BTC' */
  networkBadge: string;
  /** Chain architecture type for address validation */
  chainType: ChainType;
  /** Specific designated deposit address for this token/chain */
  depositAddress: string;
  /** Token decimal places */
  decimals: number;
  /** Inline SVG data URI or SVG string for rendering */
  icon: string;
  /** Estimated swap execution time, e.g. '7–10 min' */
  estimatedTime: string;
  /** Optional block explorer URL template for deposits or addresses */
  explorerUrl?: string;
}

export interface PriceMap {
  [symbol: string]: number;
}

export interface SwapQuote {
  fromToken: SwapToken;
  toToken: SwapToken;
  fromAmount: number;
  grossUsd: number;
  feeUsd: number; // Strictly $3.00 flat fee
  netUsd: number;
  receiveTonAmount: number;
  fromPriceUsd: number;
  tonPriceUsd: number;
  rateFormatted: string;
  minAmountRequired: number;
  isValid: boolean;
  error?: string;
  timestamp: number;
}

export interface OrderTimelineItem {
  status: OrderStatus;
  timestamp: number;
  note?: string;
}

export interface SwapOrder {
  /** Order ID formatted as GG-SWAP-XXXXXX */
  id: string;
  fromToken: SwapToken;
  toToken: SwapToken;
  fromAmount: number;
  receiveTonAmount: number;
  grossUsd: number;
  feeUsd: number; // $3.00 flat fee
  netUsd: number;
  rateFormatted: string;
  depositAddress: string;
  recipientAddress: string;
  refundAddress?: string;
  status: OrderStatus;
  createdAt: number;
  expiresAt: number; // 30-minute lock expiration
  depositTxHash?: string;
  payoutTxHash?: string;
  timeline: OrderTimelineItem[];
}

export interface CreateOrderParams {
  fromToken: SwapToken;
  toToken?: SwapToken;
  fromAmount: number;
  recipientAddress: string;
  refundAddress?: string;
  quote?: SwapQuote;
}

export interface AddressValidationResult {
  isValid: boolean;
  error?: string;
}
