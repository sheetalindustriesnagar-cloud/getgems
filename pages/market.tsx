import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { mockNFTs } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import styles from '@/styles/MyItems.module.css';

export default function MarketPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<'deals' | 'gifts' | 'stickers' | 'bundles' | 'numbers' | 'usernames'>('deals');

  const tabs = [
    { key: 'deals' as const, label: 'Deals' },
    { key: 'gifts' as const, label: 'Gifts' },
    { key: 'stickers' as const, label: 'Stickers' },
    { key: 'bundles' as const, label: 'Bundles' },
    { key: 'numbers' as const, label: 'Numbers' },
    { key: 'usernames' as const, label: 'Usernames' },
  ];

  useEffect(() => {
    if (router.isReady && router.query.tab) {
      const tab = String(router.query.tab).toLowerCase();
      if (['deals', 'gifts', 'stickers', 'bundles', 'numbers', 'usernames'].includes(tab)) {
        setFilter(tab as any);
      }
    }
  }, [router.isReady, router.query.tab]);

  return (
    <>
      <Head>
        <title>Market — Getgems</title>
      </Head>
      <div className={styles.page}>
        <div className={styles.tabs} style={{ overflowX: 'auto', paddingBottom: '8px' }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`${styles.tab} ${filter === t.key ? styles.tabActive : ''}`}
              onClick={() => {
                setFilter(t.key);
                router.push({ pathname: '/market', query: { tab: t.key } }, undefined, { shallow: true });
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dummy filter bar to mimic the UI */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', overflowX: 'auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '12px', flex: 1, display: 'flex', alignItems: 'center', gap: '8px', minWidth: '150px' }}>
             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
             <span style={{ color: 'var(--foreground_secondary)', fontSize: '14px' }}>Name or description</span>
          </div>
          <button style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '8px 12px', borderRadius: '12px', color: '#fff', cursor: 'pointer' }}>Collections ⌄</button>
          <button style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '8px 12px', borderRadius: '12px', color: '#fff', cursor: 'pointer' }}>Backdrop ⌄</button>
        </div>

        <div className={styles.grid}>
          {mockNFTs.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
