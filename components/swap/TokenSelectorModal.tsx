import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SUPPORTED_FROM_TOKENS } from '@/lib/swap/tokens';
import { SwapToken } from '@/lib/swap/types';
import { getCoinPriceUsd, getCurrentPrices } from '@/lib/swap/pricing';
import styles from '@/styles/Swap.module.css';

interface TokenSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedToken: SwapToken;
  onSelectToken: (token: SwapToken) => void;
}

type NetworkFilter =
  | 'all'
  | 'ethereum'
  | 'bitcoin'
  | 'solana'
  | 'bsc'
  | 'polygon'
  | 'tron';

const FILTER_PILLS: { key: NetworkFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ethereum', label: 'Ethereum' },
  { key: 'bitcoin', label: 'Bitcoin' },
  { key: 'solana', label: 'Solana' },
  { key: 'bsc', label: 'BNB Chain' },
  { key: 'polygon', label: 'Polygon' },
  { key: 'tron', label: 'TRON' },
];

export const TokenSelectorModal: React.FC<TokenSelectorModalProps> = ({
  isOpen,
  onClose,
  selectedToken,
  onSelectToken,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNetwork, setActiveNetwork] = useState<NetworkFilter>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const prices = getCurrentPrices();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setSearchQuery('');
      setActiveNetwork('all');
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

  const filteredTokens = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPORTED_FROM_TOKENS.filter((token) => {
      if (activeNetwork !== 'all' && token.network !== activeNetwork) {
        return false;
      }
      if (!q) return true;
      return (
        token.symbol.toLowerCase().includes(q) ||
        token.name.toLowerCase().includes(q) ||
        token.networkName.toLowerCase().includes(q) ||
        token.networkBadge.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeNetwork]);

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
          {/* Mobile Grab Bar */}
          <div className={styles.grabBar} />

          {/* Header */}
          <div className={styles.sheetHeader}>
            <h3 className={styles.sheetTitle}>Select a Token</h3>
            <button
              type="button"
              className={styles.sheetCloseBtn}
              onClick={onClose}
              aria-label="Close"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Search Box */}
          <div className={styles.searchBoxWrap}>
            <div className={styles.searchBar}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, flexShrink: 0 }}>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                className={styles.searchField}
                placeholder="Search name, symbol, or network..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearFieldBtn}
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Network Filter Tabs */}
          <div className={styles.networkPillsScroll}>
            {FILTER_PILLS.map((pill) => (
              <button
                key={pill.key}
                type="button"
                className={`${styles.networkPill} ${activeNetwork === pill.key ? styles.networkPillActive : ''}`}
                onClick={() => setActiveNetwork(pill.key)}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Token Items List */}
          <div className={styles.tokenItemsList}>
            {filteredTokens.length === 0 ? (
              <div className={styles.emptyStateCard}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>No tokens match your search</span>
              </div>
            ) : (
              filteredTokens.map((token) => {
                const isSelected = selectedToken.id === token.id;
                const price = getCoinPriceUsd(token.symbol, prices);
                return (
                  <button
                    key={token.id}
                    type="button"
                    className={`${styles.tokenRowItem} ${isSelected ? styles.tokenRowItemSelected : ''}`}
                    onClick={() => {
                      onSelectToken(token);
                      onClose();
                    }}
                  >
                    <div className={styles.tokenRowLeft}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={token.icon}
                        alt={token.symbol}
                        className={styles.tokenImg}
                      />
                      <div className={styles.tokenRowDetails}>
                        <div className={styles.tokenRowSymbolLine}>
                          <span className={styles.tokenRowSymbol}>{token.symbol}</span>
                          <span className={styles.tokenRowNetworkBadge}>{token.networkBadge}</span>
                        </div>
                        <span className={styles.tokenRowSub}>{token.name} • {token.networkName}</span>
                      </div>
                    </div>
                    <div className={styles.tokenRowRight}>
                      <span className={styles.tokenRowPrice}>
                        ${price >= 1 ? price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : price.toFixed(4)}
                      </span>
                      {isSelected && (
                        <span style={{ color: '#3069ff', fontSize: 11, fontWeight: 700 }}>
                          Selected
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
