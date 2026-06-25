import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { mockUsers } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import { formatNumber } from '@/utils/formatters';
import styles from '@/styles/User.module.css';

export default function UserPage() {
  const router = useRouter();
  const { user: id } = router.query;
  const [activeTab, setActiveTab] = useState<'collected' | 'created' | 'onSale'>('collected');
  const user = mockUsers.find((u) => u.id === id);

  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400, color: 'var(--foreground_secondary)' }}>
        Loading user profile...
      </div>
    );
  }

  const tabs = [
    { key: 'collected' as const, label: 'Collected', count: user.collected.length },
    { key: 'created' as const, label: 'Created', count: user.created.length },
    { key: 'onSale' as const, label: 'On Sale', count: user.onSale.length },
  ];

  const activeNFTs = user[activeTab];

  return (
    <>
      <Head>
        <title>{`${user.name} — Getgems Profile`}</title>
      </Head>

      <div className={styles.banner} />

      <div className={styles.page}>
        <div className={styles.profileSection}>
          <div className={styles.avatarWrap}>
            <img src={user.avatar} alt={user.name} className={styles.avatar} />
            {user.verified && (
              <span className={styles.verified}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              </span>
            )}
          </div>
          <div className={styles.profileInfo}>
            <h1 className={styles.name}>{user.name}</h1>
            {user.bio && <p className={styles.bio}>{user.bio}</p>}
            <div className={styles.profileStats}>
              <span className={styles.profileStat}>
                <span className={styles.profileStatValue}>{formatNumber(user.totalNFTs)}</span>
                <span className={styles.profileStatLabel}>NFTs</span>
              </span>
              <span className={styles.profileStat}>
                <span className={styles.profileStatValue}>{formatNumber(user.totalCollections)}</span>
                <span className={styles.profileStatLabel}>Collections</span>
              </span>
              {user.totalVolume && (
                <span className={styles.profileStat}>
                  <span className={styles.profileStatValue}>{user.totalVolume}</span>
                  <span className={styles.profileStatLabel}>TON Volume</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {activeNFTs.map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
