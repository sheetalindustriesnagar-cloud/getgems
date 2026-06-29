import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useTonAddress, useTonConnectUI } from '@tonconnect/ui-react';
import styles from '@/styles/MyItems.module.css';
import myStyles from '@/styles/MyItemsPage.module.css';

function avatarSvg(address: string): string {
  const hash = address.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
  const r = ((hash >> 16) & 0xff).toString(16).padStart(2, '0');
  const g = ((hash >> 8) & 0xff).toString(16).padStart(2, '0');
  const b = (hash & 0xff).toString(16).padStart(2, '0');
  const bg = `#${r}${g}${b}`;
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="${bg}" rx="16"/></svg>`)}`;
}

export default function MyItemsPage() {
  const address = useTonAddress();
  const [tonConnectUI] = useTonConnectUI();
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<'all' | 'gifts' | 'stickers' | 'bundles' | 'numbers' | 'usernames'>('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const tabs = [
    { key: 'all' as const, label: 'All' },
    { key: 'gifts' as const, label: 'Gifts' },
    { key: 'stickers' as const, label: 'Stickers' },
    { key: 'bundles' as const, label: 'Bundles' },
    { key: 'numbers' as const, label: 'Numbers' },
    { key: 'usernames' as const, label: 'Usernames' },
  ];

  if (!mounted) return null;

  // NOT CONNECTED
  if (!address) {
    return (
      <>
        <Head>
          <title>My Items — Getgems</title>
        </Head>
        <div className={myStyles.walletPrompt}>
          <img src="/wallet-icon.png" alt="Wallet" className={myStyles.walletImg} />
          <h2 className={myStyles.walletTitle}>Connect wallet<br/>to trade</h2>
          <button
            onClick={() => tonConnectUI.openModal().catch(() => {})}
            className={myStyles.connectBtn}
          >
            Connect Wallet
          </button>
        </div>
      </>
    );
  }

  // CONNECTED
  return (
    <>
      <Head>
        <title>My Items — Getgems</title>
      </Head>
      <div className={styles.page}>

        {/* Profile row */}
        <div className={myStyles.profileRow}>
          <button className={myStyles.profileBtn}>
            <img src={avatarSvg(address)} alt="Avatar" className={myStyles.profileAvatar} />
            <span>Open profile</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
          <button className={myStyles.menuBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>
          </button>
        </div>

        {/* Balance row */}
        <div className={myStyles.balanceRow}>
          <div className={myStyles.balanceCard}>
            <div className={myStyles.tonIcon}>
              <svg width="18" height="18" viewBox="0 0 56 56" fill="none">
                <circle cx="28" cy="28" r="28" fill="#0098EA"/>
                <path d="M37.6 15.6H18.4c-3.5 0-5.7 3.8-4 6.9l11.8 20.5c.8 1.3 2.7 1.3 3.5 0l11.8-20.5c1.7-3.1-.5-6.9-4-6.9z" fill="#fff"/>
              </svg>
            </div>
            <div>
              <div className={myStyles.balanceAmount}>0.98 <span className={myStyles.balanceUsd}>· $1.58</span></div>
              <div className={myStyles.balanceLabel}>toncoin</div>
            </div>
          </div>
          <div className={myStyles.balanceCard}>
            <div className={myStyles.gemsIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 9l10 13L22 9z" fill="#ff6b6b"/>
                <path d="M2 9l10 4 10-4" fill="#ffd93d"/>
              </svg>
            </div>
            <div>
              <div className={myStyles.balanceAmount}>0</div>
              <div className={myStyles.balanceLabel}>gems</div>
            </div>
            <button className={myStyles.infoBtn}>ⓘ</button>
          </div>
        </div>

        {/* Tabs */}
        <div className={myStyles.tabsScroll}>
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`${myStyles.tab} ${filter === t.key ? myStyles.tabActive : ''}`}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Filter bar */}
        <div className={myStyles.filterBar}>
          <div className={myStyles.searchBox}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
            <span className={myStyles.searchPlaceholder}>Name or description</span>
          </div>
          <button className={myStyles.filterBtn}>All Types ⌄</button>
          <button className={myStyles.filterBtn}>Collections ⌄</button>
        </div>

        {/* Empty state */}
        <div className={myStyles.emptyState}>
          <img src="/ghost.png" alt="No NFTs" className={myStyles.ghostImg} />
          <h3 className={myStyles.emptyTitle}>You have no NFTs.</h3>
          <p className={myStyles.emptyDesc}>
            After minting or buying, your NFTs will be displayed in this section and visible to other users.
          </p>
          <button className={myStyles.addBtn}>Add NFT</button>
        </div>

      </div>
    </>
  );
}
