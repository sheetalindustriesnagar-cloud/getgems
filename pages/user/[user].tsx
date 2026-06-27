import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '@/styles/Profile.module.css';

const GiftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 12 20 22 4 22 4 12"></polyline>
    <rect x="2" y="7" width="20" height="5"></rect>
    <line x1="12" y1="22" x2="12" y2="7"></line>
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
  </svg>
);

const InfoIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const EditIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 20h9"></path>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

const PlusCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="16"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const SortIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

const ListCheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 11 12 14 22 4"></polyline>
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
  </svg>
);

const GridIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="4" y1="21" x2="4" y2="14"></line>
    <line x1="4" y1="10" x2="4" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12" y2="3"></line>
    <line x1="20" y1="21" x2="20" y2="16"></line>
    <line x1="20" y1="12" x2="20" y2="3"></line>
    <line x1="1" y1="14" x2="7" y2="14"></line>
    <line x1="9" y1="8" x2="15" y2="8"></line>
    <line x1="17" y1="16" x2="23" y2="16"></line>
  </svg>
);

const DownChevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

export default function ProfilePage() {
  const router = useRouter();
  const { user: id } = router.query;
  const displayAddress = typeof id === 'string'
    ? `${id.slice(0, 6)}...${id.slice(-4)}`
    : '...';

  const [activeTab, setActiveTab] = useState('Collected');

  return (
    <>
      <Head>
        <title>{displayAddress} — Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        {/* Header Area */}
        <div className={styles.headerSection}>
          <div className={styles.profileTop}>
            <div className={styles.avatarPlaceholder}>
              {typeof id === 'string' ? id.slice(0, 2).toUpperCase() : '?'}
            </div>
            <div className={styles.profileInfo}>
              <div className={styles.walletAddress}>{displayAddress}</div>
              <a href="#" className={styles.domainLink}>Set Getgems Domain</a>
            </div>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>balance</div>
              <div className={styles.statValue}>0.98 GRAM</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>trading volume</div>
              <div className={styles.statValue}>0 GRAM</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statLabel}>number of trades</div>
              <div className={styles.statValue}>0</div>
            </div>
          </div>

          <div className={styles.actionsRow}>
            <button className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}>
              <GiftIcon /> Add Gift
            </button>
            <button className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}>
              <InfoIcon /> Info
            </button>
            <button className={`${styles.actionBtn} ${styles.actionBtnSecondary} ${styles.iconOnly}`}>
              <EditIcon />
            </button>
            <button className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}>
              <PlusCircleIcon /> Add Links
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabsContainer}>
          {['Collected', 'History', 'Offers', 'Favorites', 'Soulbound'].map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon}><SearchIcon /></span>
            <input type="text" className={styles.searchInput} placeholder="Name or description" />
          </div>
          <button className={styles.toolbarBtn}><SortIcon /></button>
          <button className={styles.toolbarBtn}><ListCheckIcon /></button>
          <button className={styles.toolbarBtn}><GridIcon /></button>
        </div>

        {/* Filters */}
        <div className={styles.filtersRow}>
          <button className={styles.filterSelect}>
            <FilterIcon />
          </button>
          <button className={styles.filterSelect}>
            All Types <DownChevron />
          </button>
          <button className={styles.filterSelect}>
            Collections <DownChevron />
          </button>
        </div>

        {/* Empty State */}
        <div className={styles.emptyState}>
          {/* using the ghost icon that was in the screenshot */}
          <img 
            src="https://s.getgems.io/nft/c/6594d21dfc6a38096e832d20/192/image.png" 
            alt="No NFTs ghost" 
            className={styles.emptyImage} 
            style={{ width: '160px', opacity: 0.8 }}
          />
          <div className={styles.emptyTitle}>You have no NFTs.</div>
          <div className={styles.emptyDesc}>
            After minting or buying, your NFTs will be displayed in this section and visible to other users.
          </div>
          <button className={styles.addNftBtn}>Add NFT</button>
        </div>

      </div>
    </>
  );
}
