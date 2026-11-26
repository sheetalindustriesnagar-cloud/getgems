import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useTonAddress } from '@tonconnect/ui-react';
import { SwapToken, SwapQuote, PriceMap, SwapOrder } from '@/lib/swap/types';
import { getDefaultFromToken, DESTINATION_TON_TOKEN } from '@/lib/swap/tokens';
import { calculateSwapQuote, fetchLivePrices, getCurrentPrices } from '@/lib/swap/pricing';
import { validateTonAddress, validateRefundAddress } from '@/lib/swap/validators';
import { createSwapOrder, getRecentOrders } from '@/lib/swap/storage';

import { TokenSelectorModal } from './TokenSelectorModal';
import { SwapConfirmationModal } from './SwapConfirmationModal';
import styles from '@/styles/Swap.module.css';

interface SwapCardProps {
  onOrderCreated: (order: SwapOrder) => void;
  onOpenHistory?: () => void;
}

export const SwapCard: React.FC<SwapCardProps> = ({
  onOrderCreated,
  onOpenHistory,
}) => {
  const connectedAddress = useTonAddress();

  const [fromToken, setFromToken] = useState<SwapToken>(getDefaultFromToken());
  const toToken = DESTINATION_TON_TOKEN;

  const [fromAmountStr, setFromAmountStr] = useState<string>('0.1');
  const [recipientAddress, setRecipientAddress] = useState<string>('');
  const [refundAddress, setRefundAddress] = useState<string>('');
  const [showRefund, setShowRefund] = useState<boolean>(false);
  const [isRateInverted, setIsRateInverted] = useState<boolean>(false);

  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [isRefreshingPrices, setIsRefreshingPrices] = useState(false);

  const [prices, setPrices] = useState<PriceMap>(getCurrentPrices());
  const [historyCount, setHistoryCount] = useState<number>(0);

  const refreshHistoryCount = useCallback(() => {
    const list = getRecentOrders(30);
    setHistoryCount(list.length);
  }, []);

  useEffect(() => {
    refreshHistoryCount();
  }, [refreshHistoryCount]);

  // Periodic price refresh
  useEffect(() => {
    let mounted = true;
    const loadRates = async (force = false) => {
      try {
        const live = await fetchLivePrices(force);
        if (mounted) setPrices(live);
      } catch {
        // Fallback cached
      }
    };

    loadRates(true);
    const interval = setInterval(() => loadRates(true), 15000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleManualRefresh = async () => {
    setIsRefreshingPrices(true);
    try {
      const live = await fetchLivePrices(true);
      setPrices(live);
    } finally {
      setTimeout(() => setIsRefreshingPrices(false), 500);
    }
  };

  // Parse amount
  const numericAmount = useMemo(() => {
    const clean = fromAmountStr.replace(/,/g, '.').trim();
    const parsed = parseFloat(clean);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [fromAmountStr]);

  // Quote
  const quote: SwapQuote = useMemo(() => {
    return calculateSwapQuote({
      fromToken,
      toToken,
      fromAmount: numericAmount,
      prices,
    });
  }, [fromToken, toToken, numericAmount, prices]);

  // Address validation
  const recipientValidation = useMemo(() => {
    if (!recipientAddress.trim()) {
      return { isValid: false };
    }
    return validateTonAddress(recipientAddress);
  }, [recipientAddress]);

  const refundValidation = useMemo(() => {
    if (!refundAddress.trim()) {
      return { isValid: true };
    }
    return validateRefundAddress(refundAddress, fromToken.network);
  }, [refundAddress, fromToken.network]);

  // Dynamic presets based on coin price
  const quickPresets = useMemo(() => {
    const price = quote.fromPriceUsd > 0 ? quote.fromPriceUsd : 1.0;
    const formatAmount = (usdVal: number): string => {
      const raw = usdVal / price;
      if (raw >= 10) return raw.toFixed(2);
      if (raw >= 1) return raw.toFixed(3);
      if (raw >= 0.01) return raw.toFixed(4);
      return raw.toFixed(6);
    };

    const minStr = (3.01 / price).toFixed(price > 500 ? 5 : 3);

    return [
      { label: 'Min ($3.01)', str: minStr },
      { label: '$50', str: formatAmount(50) },
      { label: '$100', str: formatAmount(100) },
      { label: '$500', str: formatAmount(500) },
      { label: '$1,000', str: formatAmount(1000) },
    ];
  }, [quote.fromPriceUsd]);

  // Paste address
  const handlePasteAddress = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        setRecipientAddress(text.trim());
      }
    } catch {
      // Permission denied
    }
  };

  // Confirm order creation
  const handleConfirmOrder = () => {
    if (!quote.isValid || !recipientValidation.isValid) return;

    setIsCreatingOrder(true);
    try {
      const newOrder = createSwapOrder({
        fromToken,
        toToken,
        fromAmount: numericAmount,
        recipientAddress: recipientAddress.trim(),
        refundAddress: refundAddress.trim() || undefined,
        quote,
      });

      refreshHistoryCount();
      setIsConfirmModalOpen(false);
      onOrderCreated(newOrder);
    } finally {
      setIsCreatingOrder(false);
    }
  };

  // Validation states
  const isInputEmpty = !fromAmountStr || numericAmount === 0;
  const isBelowMin = !isInputEmpty && quote.grossUsd <= 3.0;
  const isRecipientEmpty = !recipientAddress.trim();
  const isRecipientInvalid = !isRecipientEmpty && !recipientValidation.isValid;
  const isRefundInvalid = !!refundAddress.trim() && !refundValidation.isValid;
  const isFormValid =
    !isInputEmpty &&
    !isBelowMin &&
    !isRecipientEmpty &&
    !isRecipientInvalid &&
    !isRefundInvalid;

  const getButtonText = () => {
    if (isInputEmpty) return 'Enter an amount';
    if (isBelowMin) return 'Minimum swap is $3.01';
    if (isRecipientEmpty) return 'Enter destination address';
    if (isRecipientInvalid) return 'Invalid TON address';
    if (isRefundInvalid) return 'Invalid refund address';
    return `Swap ${fromToken.symbol} to TON`;
  };

  const truncate = (addr: string) => {
    if (!addr) return '';
    if (addr.length <= 12) return addr;
    return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
  };

  return (
    <div className={styles.swapCard}>
      {/* 1. Swap Boxes Container */}
      <div className={styles.swapBoxesGroup}>
        {/* YOU PAY MODULE */}
        <div className={styles.swapBox}>
          {/* DEDICATED LINE 1: Section Title */}
          <div className={styles.boxHeaderLine}>
            <span className={styles.boxLabel}>You Pay</span>
          </div>

          {/* DEDICATED LINE 2: Amount Input & Token Pill */}
          <div className={styles.boxMainRow}>
            <input
              type="text"
              inputMode="decimal"
              className={styles.amountInput}
              placeholder="0"
              value={fromAmountStr}
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9.,]/g, '');
                setFromAmountStr(val);
              }}
            />
            <button
              type="button"
              className={styles.tokenPillTrigger}
              onClick={() => setIsTokenModalOpen(true)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fromToken.icon}
                alt={fromToken.symbol}
                className={styles.tokenImg}
              />
              <div className={styles.tokenPillText}>
                <span className={styles.tokenPillSymbol}>{fromToken.symbol}</span>
                <span className={styles.tokenPillBadge}>{fromToken.networkBadge}</span>
              </div>
              <span className={styles.tokenPillChevron}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </button>
          </div>

          {/* DEDICATED LINE 3: Fiat Equivalent & Live Rate */}
          <div className={styles.boxSubLine}>
            <span className={styles.subText}>
              ≈ ${quote.grossUsd > 0 ? quote.grossUsd.toFixed(2) : '0.00'} USD
            </span>
            <span className={styles.subRateText}>
              1 {fromToken.symbol} = ${quote.fromPriceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>

          {/* DEDICATED LINE 4: Presets Row */}
          <div className={styles.presetsRow}>
            {quickPresets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={styles.presetButton}
                onClick={() => setFromAmountStr(preset.str)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>



        {/* YOU RECEIVE MODULE */}
        <div className={styles.swapBox}>
          {/* DEDICATED LINE 1: Section Title */}
          <div className={styles.boxHeaderLine}>
            <span className={styles.boxLabel}>You Receive</span>
            <span className={styles.badgePill}>Zero Slippage</span>
          </div>

          {/* DEDICATED LINE 2: Amount Output & TON Pill */}
          <div className={styles.boxMainRow}>
            <div className={styles.amountDisplay}>
              {quote.receiveTonAmount > 0
                ? quote.receiveTonAmount.toFixed(4)
                : '0.00'}
            </div>
            <div className={styles.lockedTonPill}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={toToken.icon}
                alt={toToken.symbol}
                className={styles.tokenImg}
              />
              <div className={styles.tokenPillText}>
                <span className={styles.tokenPillSymbol}>TON</span>
                <span className={styles.tokenPillBadge} style={{ background: '#0088cc26', color: '#0088cc' }}>
                  TON
                </span>
              </div>
            </div>
          </div>

          {/* DEDICATED LINE 3: Fiat Equivalent & Fee Status */}
          <div className={styles.boxSubLine}>
            <span className={styles.subText}>
              ≈ ${quote.netUsd > 0 ? quote.netUsd.toFixed(2) : '0.00'} USD
            </span>
            <span className={styles.feeNoticeGreen}>
              $3.00 flat fee included
            </span>
          </div>
        </div>
      </div>

      {/* 2. Destination Wallet Section */}
      <div className={styles.addressCard}>
        {/* DEDICATED LINE 1: Header Title */}
        <div className={styles.addressHeaderLine}>
          <span className={styles.addressTitle}>Destination TON Address</span>
        </div>

        {/* DEDICATED LINE 2: Connected Wallet Shortcut (If Connected) */}
        {connectedAddress && (
          <div className={styles.connectedWalletRow}>
            <button
              type="button"
              className={styles.useWalletChip}
              onClick={() => setRecipientAddress(connectedAddress)}
            >
              ⚡ Use connected wallet ({truncate(connectedAddress)})
            </button>
          </div>
        )}

        {/* DEDICATED LINE 3: Address Input & Action Buttons */}
        <div className={styles.addressFieldRow}>
          <input
            type="text"
            className={styles.addressTextInput}
            placeholder="Paste or enter your EQ... or UQ... address"
            value={recipientAddress}
            onChange={(e) => setRecipientAddress(e.target.value)}
            spellCheck={false}
            autoComplete="off"
          />
          {recipientAddress ? (
            <button
              type="button"
              className={styles.clearFieldBtn}
              onClick={() => setRecipientAddress('')}
              aria-label="Clear address"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              className={styles.actionBtnSmall}
              onClick={handlePasteAddress}
            >
              Paste
            </button>
          )}
        </div>

        {/* DEDICATED LINE 4: Real-Time Validation Feedback */}
        {recipientAddress && (
          <div className={styles.statusFeedbackLine}>
            {recipientValidation.isValid ? (
              <span className={styles.feedbackValid}>
                ✓ Valid TON destination address
              </span>
            ) : (
              <span className={styles.feedbackInvalid}>
                {recipientValidation.error || 'Invalid TON address (must start with EQ or UQ)'}
              </span>
            )}
          </div>
        )}
      </div>

      {/* 3. Optional Refund Address Accordion */}
      <div>
        <div className={styles.refundToggleLine}>
          <button
            type="button"
            className={styles.refundToggle}
            onClick={() => setShowRefund(!showRefund)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                transform: showRefund ? 'rotate(90deg)' : 'none',
                transition: 'transform 0.15s ease',
              }}
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
            {showRefund ? 'Hide refund address' : '+ Add refund address (optional)'}
          </button>
        </div>

        {showRefund && (
          <div className={styles.refundBox}>
            <span className={styles.addressTitle} style={{ fontSize: 12 }}>
              Refund {fromToken.symbol} Address ({fromToken.networkName})
            </span>
            <div className={styles.addressFieldRow}>
              <input
                type="text"
                className={styles.addressTextInput}
                placeholder={`Your ${fromToken.networkBadge} address for refunds`}
                value={refundAddress}
                onChange={(e) => setRefundAddress(e.target.value)}
                spellCheck={false}
              />
              {refundAddress && (
                <button
                  type="button"
                  className={styles.clearFieldBtn}
                  onClick={() => setRefundAddress('')}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>
            {refundAddress && !refundValidation.isValid && (
              <div className={styles.statusFeedbackLine}>
                <span className={styles.feedbackInvalid}>
                  {refundValidation.error || 'Invalid refund address format'}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Compact Metrics Strip */}
      <div className={styles.metricsStrip}>
        <div className={styles.metricRow}>
          <span
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}
            onClick={() => setIsRateInverted(!isRateInverted)}
            title="Click to flip rate display"
          >
            Exchange Rate ⇄
          </span>
          <strong style={{ cursor: 'pointer' }} onClick={() => setIsRateInverted(!isRateInverted)}>
            {isRateInverted
              ? `1 TON ≈ ${(quote.tonPriceUsd / quote.fromPriceUsd).toFixed(6)} ${fromToken.symbol}`
              : quote.rateFormatted}
          </strong>
        </div>
        <div className={styles.metricRow}>
          <span>Network & Service Fee</span>
          <strong className={styles.highlightGreen}>$3.00 USD (Flat)</strong>
        </div>
        <div className={styles.metricRow}>
          <span>Estimated Arrival</span>
          <strong>{fromToken.estimatedTime || '~2–5 min'}</strong>
        </div>
      </div>

      {/* 5. Ergonomic Primary Action Button */}
      <button
        type="button"
        className={styles.mainActionButton}
        disabled={!isFormValid}
        onClick={() => setIsConfirmModalOpen(true)}
      >
        {getButtonText()}
      </button>

      {/* Modals */}
      <TokenSelectorModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        selectedToken={fromToken}
        onSelectToken={(token) => setFromToken(token)}
      />

      <SwapConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        quote={quote}
        recipientAddress={recipientAddress}
        refundAddress={refundAddress}
        onConfirm={handleConfirmOrder}
        isCreatingOrder={isCreatingOrder}
      />
    </div>
  );
};
