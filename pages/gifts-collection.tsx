import Head from 'next/head';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { giftItems } from '@/data/mock';
import styles from '@/styles/Gifts.module.css';

const TonIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" style={{ verticalAlign: 'middle', marginTop: 2 }}>
    <circle cx="28" cy="28" r="28" fill="#0098EA"/>
    <path d="M37.6 15.6H18.4c-3.5 0-5.7 3.8-4 6.9l11.8 20.5c.8 1.3 2.7 1.3 3.5 0l11.8-20.5c1.7-3.1-.5-6.9-4-6.9zM26.3 36.8l-2.6-5-6.2-11.1c-.4-.7.1-1.6 1-1.6h7.8v17.7zM38.5 20.7l-6.2 11.1-2.6 5V19.1h7.8c.9 0 1.4.9 1 1.6z" fill="#fff"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>
    <line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>
    <line x1="1" y1="14" x2="7" y2="14"></line>
    <line x1="9" y1="8" x2="15" y2="8"></line>
    <line x1="17" y1="16" x2="23" y2="16"></line>
  </svg>
);

const CloverIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z"/>
  </svg>
);

const OffchainIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="3" x2="21" y2="21" />
    <path d="M4 12h2M18 12h2M12 4v2M12 18v2M8 8l-1.5-1.5M16 16l1.5 1.5M16 8l1.5-1.5M8 16l-1.5 1.5" />
  </svg>
);

const HeartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const DownChevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SHUFFLED_BATCHES = (() => {
  const batches: typeof giftItems = [];
  for (let i = 0; i < 100; i++) {
    batches.push(...shuffle(giftItems));
  }
  return batches;
})();

export default function GiftsCollectionPage() {
  const [visibleCount, setVisibleCount] = useState(40);
  const [activeTab, setActiveTab] = useState('Collection');
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && activeTab === 'Collection') {
          setVisibleCount((prev) => prev + 20);
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [activeTab]);

  const visibleItems = SHUFFLED_BATCHES.slice(0, visibleCount);

  return (
    <>
      <Head>
        <title>Telegram Gifts Collection — Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        {/* Header Tabs */}
        <div className={styles.headerTabs}>
          {['Collection', 'My Gifts', 'History', 'Stats', 'Comments'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${styles.headerTab} ${activeTab === tab ? styles.headerTabActive : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Actions Bar */}
        <div className={styles.actionsBar}>
          <button className={styles.addBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Gift
          </button>

          <div className={styles.toolbarRow}>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}><SearchIcon /></span>
              <input type="text" placeholder="Name or description" className={styles.searchInput} />
            </div>
            <button className={styles.iconBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <polyline points="19 12 12 19 5 12"></polyline>
              </svg>
            </button>
            <button className={styles.iconBtn}>
              <FilterIcon />
            </button>
            <button className={styles.iconBtn}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className={styles.filtersRow}>
            <button className={styles.filterBtn}>
              <FilterIcon />
            </button>
            <button className={styles.filterBtn}>
              Collections <DownChevron />
            </button>
            <button className={styles.filterBtn}>
              Backdrop <DownChevron />
            </button>
            <button className={styles.filterBtn}>
              Symbol <DownChevron />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'Collection' ? (
          <>
            <div className={styles.grid}>
              {visibleItems.map((item, i) => (
                <Link key={item.id} href={`/nft/${item.id}`} className={styles.card}>
                  <div className={styles.cardImageWrap}>
                    <div className={styles.cloverIcon}><CloverIcon /></div>
                    <div className={styles.offchainPill}>
                      <OffchainIcon /> {item.collection}
                    </div>
                    <img src={item.image} alt={item.name} className={styles.cardMainImage} />
                  </div>
                  <div className={styles.cardFooter}>
                    <div className={styles.cardFooterTop}>
                      <div className={styles.cardHeart}>
                        <HeartIcon /> 1
                      </div>
                      <div className={styles.cardMore}>...</div>
                    </div>
                    <div className={styles.cardName}>{item.name}</div>
                    <div className={styles.cardPriceRow}>
                      <TonIcon /> {item.price}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Intersection Observer Target */}
            <div ref={observerTarget} className={styles.loadingSpinner}>
              Loading more...
            </div>
          </>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <FilterIcon />
            </div>
            <div className={styles.emptyTitle}>Nothing here yet</div>
            <div className={styles.emptyDesc}>
              This {activeTab.toLowerCase()} section is currently empty.
            </div>
          </div>
        )}
      </div>
    </>
  );
}
