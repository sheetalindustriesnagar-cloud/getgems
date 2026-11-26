import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SwapQuote } from '@/lib/swap/types';
import styles from '@/styles/Swap.module.css';

interface SwapConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  quote: SwapQuote;
  recipientAddress: string;
  refundAddress?: string;
  onConfirm: () => void;
  isCreatingOrder?: boolean;
}

export const SwapConfirmationModal: React.FC<SwapConfirmationModalProps> = ({
  isOpen,
  onClose,
  quote,
  recipientAddress,
  refundAddress,
  onConfirm,
  isCreatingOrder = false,
}) => {
  const [copiedRecipient, setCopiedRecipient] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isCreatingOrder) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, isCreatingOrder]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedRecipient(true);
    setTimeout(() => setCopiedRecipient(false), 2000);
  };

  const truncateAddress = (addr: string) => {
    if (!addr) return '';
    if (addr.length <= 16) return addr;
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className={styles.sheetOverlay}
        onClick={() => !isCreatingOrder && onClose()}
      >
        <motion.div
          className={styles.sheetCard}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile Grab Bar */}
          <div className={styles.grabBar} />

          {/* Header */}
          <div className={styles.sheetHeader}>
            <h3 className={styles.sheetTitle}>Confirm Swap</h3>
            <button
              type="button"
              className={styles.sheetCloseBtn}
              onClick={onClose}
              disabled={isCreatingOrder}
              aria-label="Close"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className={styles.confirmSheetBody}>
            {/* Route Review Card */}
            <div className={styles.routeReviewCard}>
              {/* You Send */}
              <div className={styles.routeTokenRow}>
                <div className={styles.routeTokenLeft}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={quote.fromToken.icon}
                    alt={quote.fromToken.symbol}
                    className={styles.tokenImg}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>{quote.fromToken.symbol}</span>
                      <span className={styles.tokenRowNetworkBadge}>{quote.fromToken.networkBadge}</span>
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--foreground_subhead)' }}>
                      {quote.fromToken.networkName}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className={styles.routeAmountVal}>
                    {quote.fromAmount} {quote.fromToken.symbol}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--foreground_subhead)' }}>
                    ≈ ${quote.grossUsd.toFixed(2)} USD
                  </div>
                </div>
              </div>

              {/* Arrow Divider */}
              <div className={styles.routeArrowLine}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </div>

              {/* You Receive */}
              <div className={styles.routeTokenRow}>
                <div className={styles.routeTokenLeft}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={quote.toToken.icon}
                    alt={quote.toToken.symbol}
                    className={styles.tokenImg}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>TON</span>
                      <span className={styles.tokenRowNetworkBadge}>TON</span>
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--foreground_subhead)' }}>
                      The Open Network
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className={styles.routeAmountVal} style={{ color: '#10b981' }}>
                    ≈ {quote.receiveTonAmount.toFixed(4)} TON
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--foreground_subhead)' }}>
                    ≈ ${quote.netUsd.toFixed(2)} USD
                  </div>
                </div>
              </div>
            </div>

            {/* Breakdown List */}
            <div className={styles.confirmSummaryList}>
              <div className={styles.confirmSummaryRow}>
                <span>Exchange Rate</span>
                <strong>{quote.rateFormatted}</strong>
              </div>

              <div className={styles.confirmSummaryRow}>
                <span>Network & Service Fee</span>
                <strong className={styles.highlightGreen}>$3.00 USD (Flat)</strong>
              </div>

              <div className={styles.confirmSummaryRow}>
                <span>Estimated Arrival</span>
                <strong>{quote.fromToken.estimatedTime || '~2–5 min'}</strong>
              </div>

              <div className={styles.confirmSummaryRow}>
                <span>Destination Wallet</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 12 }}>
                    {truncateAddress(recipientAddress)}
                  </span>
                  <button
                    type="button"
                    className={styles.actionBtnSmall}
                    onClick={() => handleCopy(recipientAddress)}
                    style={{ padding: '2px 7px', fontSize: 11 }}
                  >
                    {copiedRecipient ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {refundAddress && (
                <div className={styles.confirmSummaryRow}>
                  <span>Refund Wallet</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 12 }}>
                    {truncateAddress(refundAddress)}
                  </span>
                </div>
              )}
            </div>

            {/* Security Notice */}
            <div className={styles.securityPillNotice}>
              🛡️ Deposit address is generated on the next step. Send the exact amount to receive TON directly into your wallet.
            </div>

            {/* Action Buttons */}
            <div className={styles.buttonRowTwo}>
              <button
                type="button"
                className={styles.secondaryCancelBtn}
                onClick={onClose}
                disabled={isCreatingOrder}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.mainActionButton}
                style={{ flex: 1.5, height: 48 }}
                onClick={onConfirm}
                disabled={isCreatingOrder}
              >
                {isCreatingOrder ? (
                  <>
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" />
                    </svg>
                    Creating...
                  </>
                ) : (
                  'Confirm Swap'
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
