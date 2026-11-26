import { calculateSwapQuote } from './pricing';
import { DESTINATION_TON_TOKEN } from './tokens';
import { CreateOrderParams, OrderStatus, SwapOrder } from './types';

export const ORDER_EXPIRATION_MS = 30 * 60 * 1000; // 30 minutes
export const STORAGE_KEY = 'getgems_swap_orders';

// In-memory fallback storage for SSR / node environments
const inMemoryOrders: Record<string, SwapOrder> = {};

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/**
 * Generates an order ID adhering to the format: GG-SWAP-XXXXXX
 * (GG-SWAP- followed by 6 uppercase alphanumeric characters).
 */
export function generateOrderId(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `GG-SWAP-${code}`;
}

/**
 * Reads all stored orders from localStorage or in-memory fallback.
 */
export function getAllOrders(): Record<string, SwapOrder> {
  if (isBrowser()) {
    try {
      const data = window.localStorage.getItem(STORAGE_KEY);
      if (!data) return {};
      return JSON.parse(data) as Record<string, SwapOrder>;
    } catch {
      return {};
    }
  }
  return { ...inMemoryOrders };
}

/**
 * Persists all orders into localStorage and in-memory cache.
 */
export function saveAllOrders(orders: Record<string, SwapOrder>): void {
  if (isBrowser()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Storage full or unavailable
    }
  } else {
    // Keep in-memory store synchronized
    Object.keys(inMemoryOrders).forEach((key) => delete inMemoryOrders[key]);
    Object.assign(inMemoryOrders, orders);
  }
}

/**
 * Checks if an order has exceeded its 30-minute lock expiration.
 */
export function isOrderExpired(order: SwapOrder): boolean {
  return Date.now() > order.expiresAt;
}

/**
 * Helper to auto-expire an order if awaiting deposit and past expiresAt.
 */
function applyOrderExpiration(order: SwapOrder): SwapOrder {
  if (order.status === 'awaiting_deposit' && isOrderExpired(order)) {
    order.status = 'expired';
    order.timeline.push({
      status: 'expired',
      timestamp: order.expiresAt,
      note: 'Deposit window expired (30 minutes)',
    });
  }
  return order;
}

/**
 * Saves or updates a single order in storage.
 */
export function saveSwapOrder(order: SwapOrder): void {
  const orders = getAllOrders();
  orders[order.id] = order;
  saveAllOrders(orders);
}

/**
 * Creates and persists a new swap order.
 * Sets 30-minute lock expiration and initial 'awaiting_deposit' state.
 */
export function createSwapOrder(params: CreateOrderParams): SwapOrder {
  const now = Date.now();
  const id = generateOrderId();
  const toToken = params.toToken ?? DESTINATION_TON_TOKEN;

  // Use provided quote or calculate fresh quote
  const quote =
    params.quote ??
    calculateSwapQuote({
      fromToken: params.fromToken,
      toToken,
      fromAmount: params.fromAmount,
    });

  const expiresAt = now + ORDER_EXPIRATION_MS;

  const order: SwapOrder = {
    id,
    fromToken: params.fromToken,
    toToken,
    fromAmount: params.fromAmount,
    receiveTonAmount: quote.receiveTonAmount,
    grossUsd: quote.grossUsd,
    feeUsd: quote.feeUsd,
    netUsd: quote.netUsd,
    rateFormatted: quote.rateFormatted,
    depositAddress: params.fromToken.depositAddress,
    recipientAddress: params.recipientAddress.trim(),
    refundAddress: params.refundAddress ? params.refundAddress.trim() : undefined,
    status: 'awaiting_deposit',
    createdAt: now,
    expiresAt,
    timeline: [
      {
        status: 'awaiting_deposit',
        timestamp: now,
        note: `Order initiated. Please send ${params.fromAmount} ${params.fromToken.symbol} to the designated deposit address.`,
      },
    ],
  };

  saveSwapOrder(order);
  return order;
}

/**
 * Retrieves an order by its ID, checking and applying 30-minute lock expiration.
 */
export function getOrderById(orderId: string): SwapOrder | null {
  if (!orderId) return null;
  const orders = getAllOrders();
  const order = orders[orderId];
  if (!order) return null;

  const prevStatus = order.status;
  const checkedOrder = applyOrderExpiration(order);

  // If status transitioned to expired, persist change
  if (checkedOrder.status !== prevStatus) {
    orders[orderId] = checkedOrder;
    saveAllOrders(orders);
  }

  return checkedOrder;
}

/**
 * Retrieves the most recent swap orders (most recent first, up to specified limit).
 */
export function getRecentOrders(limit = 20): SwapOrder[] {
  const ordersMap = getAllOrders();
  let hasUpdates = false;

  const orders = Object.values(ordersMap).map((order) => {
    const prevStatus = order.status;
    const checked = applyOrderExpiration(order);
    if (checked.status !== prevStatus) {
      hasUpdates = true;
    }
    return checked;
  });

  if (hasUpdates) {
    const updatedMap: Record<string, SwapOrder> = {};
    for (const ord of orders) {
      updatedMap[ord.id] = ord;
    }
    saveAllOrders(updatedMap);
  }

  // Sort by createdAt descending (most recent first)
  orders.sort((a, b) => b.createdAt - a.createdAt);

  return orders.slice(0, limit);
}

/**
 * Updates an order status (and optional transaction hashes or notes).
 */
export function updateOrderStatus(
  orderId: string,
  newStatus: OrderStatus,
  details?: {
    depositTxHash?: string;
    payoutTxHash?: string;
    note?: string;
  }
): SwapOrder | null {
  const orders = getAllOrders();
  const order = orders[orderId];
  if (!order) return null;

  order.status = newStatus;
  if (details?.depositTxHash) {
    order.depositTxHash = details.depositTxHash;
  }
  if (details?.payoutTxHash) {
    order.payoutTxHash = details.payoutTxHash;
  }

  const defaultNotes: Record<OrderStatus, string> = {
    awaiting_deposit: 'Awaiting deposit transaction',
    confirming: 'Deposit detected on chain, waiting for network confirmations',
    sending_ton: 'Confirmations reached, sending Toncoin to destination wallet',
    completed: 'Toncoin successfully delivered',
    expired: 'Order expired without deposit',
  };

  order.timeline.push({
    status: newStatus,
    timestamp: Date.now(),
    note: details?.note ?? defaultNotes[newStatus],
  });

  orders[orderId] = order;
  saveAllOrders(orders);

  return order;
}

/**
 * Deletes an order from storage by ID.
 */
export function deleteOrder(orderId: string): boolean {
  const orders = getAllOrders();
  if (!orders[orderId]) return false;
  delete orders[orderId];
  saveAllOrders(orders);
  return true;
}

/**
 * Clears all orders (primarily for tests or resets).
 */
export function clearAllOrders(): void {
  if (isBrowser()) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  Object.keys(inMemoryOrders).forEach((key) => delete inMemoryOrders[key]);
}
