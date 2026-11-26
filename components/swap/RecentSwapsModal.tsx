import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SwapOrder } from '@/lib/swap/types';
import { getRecentOrders, clearAllOrders } from '@/lib/swap/storage';
import styles from '@/styles/Swap.module.css';

interface RecentSwapsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOrder: (order: SwapOrder) => void;
}

export const RecentSwapsModal: React.FC<RecentSwapsModalProps> = ({
  isOpen,
  onClose,
  onSelectOrder,
}) => {
  const [orders, setOrders] = useState<SwapOrder[]>([]);

  useEffect(() => {
    if (isOpen) {
      setOrders(getRecentOrders(30));
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear your swap history?')) {
      clearAllOrders();
      setOrders([]);
    }
  };

  const formatOrderTime = (timestamp: number) => {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusClass = (status: SwapOrder['status']) => {
    switch (status) {
      case 'completed':
        return styles.statusCompleted;
      case 'confirming':
      case 'sending_ton':
        return styles.statusConfirming;
      case 'expired':
        return styles.statusExpired;
      default:
        return styles.statusAwaiting;
    }
  };

  const formatStatusLabel = (status: SwapOrder['status']) => {
    switch (status) {
      case 'awaiting_deposit':
        return 'Awaiting';
      case 'confirming':
        return 'Confirming';
      case 'sending_ton':
        return 'Sending';
      case 'completed':
        return 'Completed';
      case 'expired':
        return 'Expired';
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className={styles.sheetOverlay} onClick={onClose}>
        <motion.div
          className={styles.sheetCard}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile Grab Handle */}
          <div className={styles.grabBar} />

          {/* Header */}
          <div className={styles.sheetHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 className={styles.sheetTitle}>Swap History</h3>
              {orders.length > 0 && (
                <span className={styles.badgePill} style={{ position: 'static' }}>
                  {orders.length}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {orders.length > 0 && (
                <button
                  type="button"
                  className={styles.actionBtnSmall}
                  onClick={handleClear}
                  title="Clear history"
                  aria-label="Clear swap history"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              )}
              <button
                type="button"
                className={styles.sheetCloseBtn}
                onClick={onClose}
                aria-label="Close"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* List */}
          <div className={styles.tokenItemsList}>
            {orders.length === 0 ? (
              <div className={styles.emptyStateCard}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span style={{ fontWeight: 600 }}>No swap history yet</span>
                <span style={{ fontSize: 12, opacity: 0.7 }}>
                  Your completed and pending swaps will appear here.
                </span>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className={styles.historyCardItem}
                  onClick={() => {
                    onSelectOrder(order);
                    onClose();
                  }}
                >
                  <div className={styles.historyItemHead}>
                    <span>{order.id}</span>
                    <span className={`${styles.statusTag} ${getStatusClass(order.status)}`}>
                      {formatStatusLabel(order.status)}
                    </span>
                  </div>
                  <div className={styles.historyItemBody}>
                    <span>
                      {order.fromAmount} {order.fromToken.symbol} → {order.receiveTonAmount.toFixed(2)} TON
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--foreground_subhead)' }}>
                      {formatOrderTime(order.createdAt)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
