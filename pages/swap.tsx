import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { SwapCard, SwapOrderView, RecentSwapsModal } from '@/components/swap';
import { SwapOrder } from '@/lib/swap/types';
import { getOrderById, getRecentOrders } from '@/lib/swap/storage';
import { getCurrentPrices } from '@/lib/swap/pricing';
import styles from '@/styles/Swap.module.css';

export default function SwapPage() {
  const router = useRouter();
  const [activeOrder, setActiveOrder] = useState<SwapOrder | null>(null);
  const [isRecentModalOpen, setIsRecentModalOpen] = useState(false);
  const [historyCount, setHistoryCount] = useState<number>(0);
  const [prices, setPrices] = useState(getCurrentPrices());

  // Load order from query parameter ?order=GG-SWAP-XXXXXX
  useEffect(() => {
    if (router.isReady && router.query.order) {
      const orderId = String(router.query.order);
      const existing = getOrderById(orderId);
      if (existing) {
        setActiveOrder(existing);
      }
    }
  }, [router.isReady, router.query.order]);

  // Update history count
  useEffect(() => {
    const list = getRecentOrders(30);
    setHistoryCount(list.length);
  }, [activeOrder]);

  const handleOrderCreated = (order: SwapOrder) => {
    setActiveOrder(order);
    router.push({ pathname: '/swap', query: { order: order.id } }, undefined, {
      shallow: true,
    });
  };

  const handleSelectRecentOrder = (order: SwapOrder) => {
    setActiveOrder(order);
    router.push({ pathname: '/swap', query: { order: order.id } }, undefined, {
      shallow: true,
    });
  };

  const handleBackToSwap = () => {
    setActiveOrder(null);
    router.push('/swap', undefined, { shallow: true });
  };

  const tonPrice = prices.TON || 0.967;
  const ethPrice = prices.ETH || 1690;
  const ethToTonRate = (ethPrice / tonPrice).toFixed(0);

  return (
    <>
      <Head>
        <title>Swap Crypto to TON — Getgems</title>
        <meta
          name="description"
          content="Seamlessly swap Bitcoin, Ethereum, Solana, USDT, USDC across EVM, Tron and Solana directly to TON at live rates with Getgems."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover" />
      </Head>

      <div className={styles.pageContainer}>
        <div className={styles.swapContainer}>
          {/* Top Segmented Navigation & Live Indicator */}
          {!activeOrder && (
            <div className={styles.topNavRow}>
              <div className={styles.segmentedTabs}>
                <button
                  type="button"
                  className={`${styles.segmentTab} ${styles.segmentTabActive}`}
                >
                  Swap
                </button>
                <button
                  type="button"
                  className={styles.segmentTab}
                  onClick={() => setIsRecentModalOpen(true)}
                >
                  History {historyCount > 0 && `(${historyCount})`}
                </button>
              </div>

              <div
                className={styles.liveRateBadge}
                title="Live rates from TonAPI & Binance"
              >
                <span className={styles.pulseDot} />
                <span>1 ETH ≈ {Number(ethToTonRate).toLocaleString()} TON</span>
              </div>
            </div>
          )}

          {/* Active View: Order Deposit Screen or Main Swap Card */}
          {activeOrder ? (
            <SwapOrderView
              initialOrder={activeOrder}
              onBackToSwap={handleBackToSwap}
              onOpenHistory={() => setIsRecentModalOpen(true)}
              historyCount={historyCount}
            />
          ) : (
            <SwapCard
              onOrderCreated={handleOrderCreated}
              onOpenHistory={() => setIsRecentModalOpen(true)}
            />
          )}

          {/* History Bottom Sheet / Modal */}
          <RecentSwapsModal
            isOpen={isRecentModalOpen}
            onClose={() => setIsRecentModalOpen(false)}
            onSelectOrder={handleSelectRecentOrder}
          />
        </div>
      </div>
    </>
  );
}
