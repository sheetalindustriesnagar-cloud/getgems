import React, { useState, useEffect, useRef } from 'react';
import { SwapOrder, OrderStatus } from '@/lib/swap/types';
import { updateOrderStatus, getOrderById } from '@/lib/swap/storage';
import { QRCodeSVG } from './QRCodeSVG';
import styles from '@/styles/Swap.module.css';

interface SwapOrderViewProps {
  initialOrder: SwapOrder;
  onBackToSwap: () => void;
  onOpenHistory?: () => void;
  historyCount?: number;
}

const STEPS: { status: OrderStatus; label: string }[] = [
  { status: 'awaiting_deposit', label: 'Deposit' },
  { status: 'confirming', label: 'Confirming' },
  { status: 'sending_ton', label: 'Sending' },
  { status: 'completed', label: 'Completed' },
];

export const SwapOrderView: React.FC<SwapOrderViewProps> = ({
  initialOrder,
  onBackToSwap,
  onOpenHistory,
  historyCount = 0,
}) => {
  const [order, setOrder] = useState<SwapOrder>(initialOrder);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [showQR, setShowQR] = useState(true);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const simulationTimersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    setOrder(initialOrder);
  }, [initialOrder]);

  useEffect(() => {
    return () => {
      simulationTimersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    const calcTime = () => {
      const remaining = Math.max(0, Math.floor((order.expiresAt - Date.now()) / 1000));
      setTimeLeft(remaining);

      if (remaining === 0 && order.status === 'awaiting_deposit') {
        const refreshed = getOrderById(order.id);
        if (refreshed) setOrder(refreshed);
      }
    };

    calcTime();
    const interval = setInterval(calcTime, 1000);
    return () => clearInterval(interval);
  }, [order.expiresAt, order.id, order.status]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCopy = (text: string, type: 'address' | 'amount' | 'orderId') => {
    navigator.clipboard.writeText(text);
    if (type === 'address') {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } else if (type === 'amount') {
      setCopiedAmount(true);
      setTimeout(() => setCopiedAmount(false), 2000);
    } else {
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2000);
    }
  };

  const handleFundsSent = () => {
    if (order.status !== 'awaiting_deposit') return;

    setIsSimulating(true);

    const updated = updateOrderStatus(order.id, 'confirming', {
      note: 'Deposit marked as sent by user. Verifying network confirmations...',
    });
    if (updated) setOrder({ ...updated });

    // Step 2: sending_ton after 6s
    const t1 = setTimeout(() => {
      const step2 = updateOrderStatus(order.id, 'sending_ton', {
        note: 'Deposit confirmed. Dispatching Toncoins to destination address...',
      });
      if (step2) setOrder({ ...step2 });
    }, 6000);

    // Step 3: completed after 12s
    const t2 = setTimeout(() => {
      const step3 = updateOrderStatus(order.id, 'completed', {
        payoutTxHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        note: 'Swap completed successfully. Toncoins delivered!',
      });
      if (step3) setOrder({ ...step3 });
      setIsSimulating(false);
    }, 12000);

    simulationTimersRef.current.push(t1, t2);
  };

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'awaiting_deposit':
        return 0;
      case 'confirming':
        return 1;
      case 'sending_ton':
        return 2;
      case 'completed':
        return 3;
      case 'expired':
        return -1;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  const truncate = (addr: string) => {
    if (!addr || addr.length <= 14) return addr;
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  return (
    <div className={styles.orderViewWrap}>
      {/* Top Nav */}
      <div className={styles.orderNavHeader}>
        <button type="button" className={styles.backArrowBtn} onClick={onBackToSwap}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={styles.orderTagBtn}
            onClick={() => handleCopy(order.id, 'orderId')}
            title="Click to copy Order ID"
          >
            <span>{order.id}</span>
            <span style={{ fontSize: 10, color: 'var(--button_primary_background)' }}>
              {copiedOrderId ? '✓ Copied' : 'Copy'}
            </span>
          </button>
          {onOpenHistory && (
            <button
              type="button"
              className={styles.iconButton}
              onClick={onOpenHistory}
              title="Swap History"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {historyCount > 0 && (
                <span className={styles.historyBadge}>{historyCount}</span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Order Container */}
      <div className={styles.swapCard}>
        {/* Step Tracker */}
        <div className={styles.timelineStepper}>
          <div className={styles.stepConnector} />
          {STEPS.map((step, idx) => {
            const isDone = currentStepIdx > idx || order.status === 'completed';
            const isActive = currentStepIdx === idx && order.status !== 'completed';
            return (
              <div key={step.status} className={styles.stepCol}>
                <div
                  className={`${styles.stepDot} ${
                    isDone ? styles.stepDotDone : isActive ? styles.stepDotActive : ''
                  }`}
                >
                  {isDone ? (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
                <span
                  className={`${styles.stepTitle} ${isActive ? styles.stepTitleActive : ''}`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Deposit Box (When Awaiting Deposit) */}
        {order.status === 'awaiting_deposit' && (
          <div className={styles.depositCard}>
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--foreground_subhead)', fontWeight: 600 }}>
                Send the exact deposit to the address below:
              </span>
            </div>

            {/* Amount Box */}
            <div className={styles.amountBoxInner}>
              <div>
                <span style={{ fontSize: 11, color: 'var(--foreground_subhead)', display: 'block' }}>
                  Amount to Send
                </span>
                <span className={styles.amountHeroNum}>
                  {order.fromAmount} {order.fromToken.symbol}
                </span>
              </div>
              <button
                type="button"
                className={styles.actionBtnSmall}
                onClick={() => handleCopy(order.fromAmount.toString(), 'amount')}
              >
                {copiedAmount ? '✓ Copied' : 'Copy'}
              </button>
            </div>

            {/* Warning Banner */}
            <div className={styles.warningBannerPill}>
              ⚠️ Send only via <strong>{order.fromToken.networkName} ({order.fromToken.networkBadge})</strong>. Other networks will result in permanent loss.
            </div>

            {/* Deposit Address */}
            <div className={styles.addressBoxInner}>
              <span style={{ fontSize: 11, color: 'var(--foreground_subhead)' }}>
                Deposit Address
              </span>
              <span className={styles.addressHeroText}>{order.depositAddress}</span>
              <button
                type="button"
                className={styles.copyDepositAddressBtn}
                onClick={() => handleCopy(order.depositAddress, 'address')}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                {copiedAddress ? 'Address Copied!' : 'Copy Deposit Address'}
              </button>
            </div>

            {/* QR Code */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className={styles.refundToggle}
                onClick={() => setShowQR(!showQR)}
              >
                {showQR ? 'Hide QR Code' : 'Show QR Code'}
              </button>
              {showQR && (
                <div className={styles.qrContainerBox}>
                  <QRCodeSVG value={order.depositAddress} size={140} />
                </div>
              )}
            </div>

            {/* Countdown */}
            <div className={`${styles.countdownPill} ${timeLeft < 300 ? styles.countdownWarning : ''}`}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{timeLeft > 0 ? `${formatTimer(timeLeft)} remaining` : 'Order Expired'}</span>
            </div>

            {/* Primary Action Button */}
            <button
              type="button"
              className={styles.mainActionButton}
              onClick={handleFundsSent}
              disabled={isSimulating || timeLeft === 0}
            >
              {isSimulating ? (
                <>
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 1s linear infinite' }}>
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" />
                  </svg>
                  Verifying...
                </>
              ) : (
                'I Have Sent Payment'
              )}
            </button>
          </div>
        )}

        {/* Confirming or Sending State */}
        {(order.status === 'confirming' || order.status === 'sending_ton') && (
          <div className={styles.depositCard} style={{ textAlign: 'center', padding: '28px 16px' }}>
            <svg className="animate-spin" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#3069ff" strokeWidth="2.5" style={{ margin: '0 auto 10px', animation: 'spin 1.5s linear infinite' }}>
              <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
              <path d="M12 2a10 10 0 0 1 10 10" />
            </svg>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 4px' }}>
              {order.status === 'confirming' ? 'Confirming Deposit...' : 'Sending TON...'}
            </h3>
            <p style={{ fontSize: 12, color: 'var(--foreground_subhead)', margin: 0 }}>
              {order.status === 'confirming'
                ? 'Your transaction is being confirmed on the blockchain.'
                : `Transferring ${order.receiveTonAmount.toFixed(4)} TON to ${truncate(order.recipientAddress)}`}
            </p>
          </div>
        )}

        {/* Completed State */}
        {order.status === 'completed' && (
          <div className={styles.depositCard} style={{ textAlign: 'center', padding: '28px 16px', background: 'rgba(16, 185, 129, 0.08)' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#10b981', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 4px', color: '#10b981' }}>
              Swap Completed!
            </h3>
            <p style={{ fontSize: 13, color: 'var(--foreground_subhead)', margin: '0 0 16px' }}>
              Sent <strong>{order.receiveTonAmount.toFixed(4)} TON</strong> to{' '}
              <span style={{ fontFamily: 'monospace' }}>{truncate(order.recipientAddress)}</span>
            </p>
            <button
              type="button"
              className={styles.mainActionButton}
              onClick={onBackToSwap}
            >
              Start New Swap
            </button>
          </div>
        )}

        {/* Order Breakdown Strip */}
        <div className={styles.metricsStrip}>
          <div className={styles.metricRow}>
            <span>You Send</span>
            <strong>{order.fromAmount} {order.fromToken.symbol}</strong>
          </div>
          <div className={styles.metricRow}>
            <span>You Receive</span>
            <strong style={{ color: '#10b981' }}>{order.receiveTonAmount.toFixed(4)} TON</strong>
          </div>
          <div className={styles.metricRow}>
            <span>Network Fee</span>
            <strong>${order.feeUsd.toFixed(2)} USD (Flat)</strong>
          </div>
          <div className={styles.metricRow}>
            <span>Destination</span>
            <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{truncate(order.recipientAddress)}</span>
          </div>
          {order.refundAddress && (
            <div className={styles.metricRow}>
              <span>Refund</span>
              <span style={{ fontFamily: 'monospace', fontSize: 12 }}>{truncate(order.refundAddress)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
