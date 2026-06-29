import Head from 'next/head';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { stickerPacks } from '@/data/gifts';
import styles from '@/styles/StickerPack.module.css';

const FireIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C8 6 4 10 4 14c0 4.4 3.6 8 8 8s8-3.6 8-8c0-4-4-8-8-12z"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/>
    <line x1="12" y1="18" x2="20" y2="18"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const TRENDING_TAGS = [
  'Toy Bears', 'Swiss Watches', 'Vintage Cigars', 'Diamond Rings',
  'Scared Cats', 'Victory Medals', 'TON Mail', 'Exclusive',
];

export default function StickerPackPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let list = stickerPacks;
    if (activeTag) {
      list = list.filter((p) => p.name === activeTag);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    return list;
  }, [search, activeTag]);

  const spotlight = stickerPacks[1];

  return (
    <>
      <Head>
        <title>Sticker Packs — Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className={styles.heroBg} />
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <FireIcon /> 12 collections
            </div>
            <h1 className={styles.heroTitle}>Sticker Packs</h1>
            <p className={styles.heroSubtitle}>
              Collect, trade and showcase unique sticker packs on the TON blockchain.
              Each pack contains exclusive digital stickers.
            </p>
          </div>
        </section>

        <div className={styles.container}>
          {/* ── Controls ── */}
          <div className={styles.controls}>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}><SearchIcon /></span>
              <input
                type="text"
                placeholder="Search sticker packs..."
                className={styles.searchInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className={styles.filterBtn}>
              <FilterIcon /> All Packs
            </button>
          </div>

          {/* ── Trending Tags ── */}
          <div className={styles.trendingRow}>
            {TRENDING_TAGS.map((tag) => (
              <button
                key={tag}
                className={`${styles.trendingChip} ${activeTag === tag ? styles.trendingChipActive : ''}`}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              >
                <FireIcon /> {tag}
              </button>
            ))}
          </div>

          {/* ── Spotlight ── */}
          <Link href={`/collection/gift_${spotlight.name.toLowerCase().replace(/\s+/g, '-')}`} className={styles.spotlight}>
            <div className={styles.spotlightBg} style={{ background: spotlight.gradient }} />
            <div className={styles.spotlightInner}>
              <img src={spotlight.image} alt={spotlight.name} className={styles.spotlightImage} />
              <div className={styles.spotlightInfo}>
                <div className={styles.spotlightLabel}>Featured Pack</div>
                <h2 className={styles.spotlightTitle}>{spotlight.name}</h2>
                <p className={styles.spotlightDesc}>
                  {spotlight.count} unique sticker{spotlight.count !== 1 ? 's' : ''} available in this collection.
                  Collect them all before they are gone.
                </p>
                <span className={styles.spotlightBtn}>
                  Explore Pack <ChevronRight />
                </span>
              </div>
            </div>
          </Link>

          {/* ── Stats ── */}
          <div className={styles.statsBar}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{stickerPacks.length}</div>
              <div className={styles.statLabel}>Packs</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{stickerPacks.reduce((s, p) => s + p.count, 0)}</div>
              <div className={styles.statLabel}>Stickers</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>12.4K</div>
              <div className={styles.statLabel}>Owners</div>
            </div>
          </div>

          {/* ── Section Title ── */}
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>
              {activeTag ? activeTag : 'All Packs'}
            </h2>
            <span className={styles.seeAllBtn}>
              {filtered.length} pack{filtered.length !== 1 ? 's' : ''} <ChevronRight />
            </span>
          </div>

          {/* ── Grid ── */}
          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((pack) => (
                <Link
                  key={pack.id}
                  href={`/collection/gift_${pack.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={styles.card}
                >
                  <div className={styles.cardImageWrap}>
                    <img src={pack.image} alt={pack.name} className={styles.cardImage} />
                    <div className={styles.cardOverlay} />
                    <div className={styles.cardGradientBar} style={{ background: pack.gradient }} />
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardName}>{pack.name}</h3>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardCount}>{pack.count} item{pack.count !== 1 ? 's' : ''}</span>
                      <span className={styles.cardArrow}>
                        <ChevronRight />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}><SearchIcon /></div>
              <div className={styles.emptyTitle}>No packs found</div>
              <div className={styles.emptyDesc}>
                No sticker packs match your search. Try a different term.
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
