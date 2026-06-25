import Head from 'next/head';
import { useState } from 'react';
import { mockNFTs } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import styles from '@/styles/MyItems.module.css';

export default function MyItemsPage() {
  const [filter, setFilter] = useState<'all' | 'owned' | 'onSale' | 'created'>('all');

  const filtered = filter === 'all' ? mockNFTs : mockNFTs.slice(0, 20);
  const tabs = [
    { key: 'all' as const, label: 'All Items' },
    { key: 'owned' as const, label: 'Owned' },
    { key: 'onSale' as const, label: 'On Sale' },
    { key: 'created' as const, label: 'Created' },
  ];

  return (
    <>
      <Head>
        <title>My Items — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>My Items</h1>
        <div className={styles.tabs}>
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`${styles.tab} ${filter === t.key ? styles.tabActive : ''}`}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
