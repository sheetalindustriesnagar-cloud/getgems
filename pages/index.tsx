import Head from 'next/head';
import { useState } from 'react';
import { motion } from 'framer-motion';
import type { NextPageWithLayout } from './_app';
import {
  banners,
  topCollectionsData,
  topGiftsData,
  topStickersData,
  aboutTonData,
  RankingItem
} from '@/data/mock';
import { localGifts, shuffleGifts, featuredImages, aboutImages, explorerImages } from '@/data/gifts';
import styles from '@/styles/Home.module.css';

/* ── Micro Icons ─────────────────────────────────────────── */
const VerifiedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className={styles.verifiedIcon}>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.2 14.8L6 12.1l1.4-1.4 3.4 3.4 5.8-5.8L18 9.7l-7.2 7.1z" fill="currentColor"/>
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const DiamondIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={styles.diamondIcon}>
    <path d="M12 2L2 12l10 10 10-10L12 2z"/>
  </svg>
);
const CloverIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0-4-4z"/>
  </svg>
);
const OffchainIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="3" x2="21" y2="21" />
    <path d="M4 12h2M18 12h2M12 4v2M12 18v2M8 8l-1.5-1.5M16 16l1.5 1.5M16 8l1.5-1.5M8 16l-1.5 1.5" />
  </svg>
);
const HeartIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

/* ── Animation Variants ──────────────────────────────────────── */
const sectionVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeInOut' } }
};

/* ── Reusable Ranking List Component ─────────────────────────── */
const RankingList = ({ items }: { items: RankingItem[] }) => (
  <div className={styles.rankingGrid}>
    {items.map((item, i) => (
      <div key={item.rank || item.name} className={styles.rankingRow}>
        <div className={styles.rankNum}>{i + 1}</div>
        <div className={styles.rankAvatarWrap}>
          <img src={item.avatar} alt={item.name} className={styles.rankAvatar} />
        </div>
        <div className={styles.rankInfo}>
          <div className={styles.rankNameRow}>
            <span className={styles.rankName}>{item.name}</span>
            {item.verified && <VerifiedIcon />}
          </div>
          <div className={styles.rankSubtitle}>
            {item.subtitle ? item.subtitle : (
              <span className={styles.rankFloor}>
                Floor: <DiamondIcon /> {item.floor}
              </span>
            )}
          </div>
        </div>
        <div className={styles.rankStats}>
          <div className={styles.rankVol}>
            <DiamondIcon size={14} /> {item.volume}
          </div>
          <div className={`${styles.rankChange} ${item.change?.startsWith('+') ? styles.green : styles.red}`}>
            {item.change}
          </div>
        </div>
      </div>
    ))}
  </div>
);

const TimeTabs = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => (
  <div className={styles.tabs}>
    {['1 day', '7 days', '30 days', 'All time'].map(t => (
      <button
        key={t}
        className={`${styles.tab} ${value === t ? styles.tabActive : ''}`}
        onClick={() => onChange(t)}
      >{t}</button>
    ))}
  </div>
);

/* ══════════════════════════════════════════════════════════ */
export default function Home() {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [collectionsTab, setCollectionsTab] = useState('1 day');
  const [giftsTab, setGiftsTab] = useState('1 day');
  const [stickersTab, setStickersTab] = useState('1 day');
  const [auctionsTab, setAuctionsTab] = useState('All');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [collectionsShowAll, setCollectionsShowAll] = useState(false);
  const [giftsShowAll, setGiftsShowAll] = useState(false);
  const [stickersShowAll, setStickersShowAll] = useState(false);

  const handleDotClick = (i: number) => {
    const el = document.querySelector('[data-banner-scroll]');
    if (el) {
      (el as HTMLElement).children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
    }
  };

  // For marquee
  const shuffledGifts = shuffleGifts(localGifts);
  const marqueeLuckyBuys = [...shuffledGifts, ...shuffledGifts, ...shuffledGifts];

  return (
    <>
      <Head>
        <title>Getgems - NFT Marketplace on TON</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        <main className={styles.main}>

          {/* ── HERO BANNERS ── */}
          <motion.section 
            className={styles.bannerSection}
            initial="hidden" animate="visible" variants={sectionVariants}
          >
            <div className={styles.bannerScroll} data-banner-scroll onScroll={(e) => {
              const el = e.currentTarget;
              const idx = Math.round(el.scrollLeft / el.clientWidth);
              setBannerIdx(idx);
            }}>
              {banners.map((b, i) => (
                <div key={b.id} className={styles.bannerCard}>
                  <div className={styles.bannerImgWrap}>
                    <img src={b.image} alt={b.title} className={styles.bannerImg} />
                    {b.badge && <div className={styles.bannerBadge}>{b.badge}</div>}
                  </div>
                  <div className={styles.bannerMeta}>
                    <div className={styles.bannerTitle}>{b.title}</div>
                    <div className={styles.bannerDesc}>{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.dots}>
              {banners.map((_, i) => (
                <button key={i} className={`${styles.dot} ${i === bannerIdx ? styles.dotActive : ''}`} onClick={() => handleDotClick(i)} />
              ))}
            </div>
          </motion.section>

          {/* ── LUCKY BUYS (Marquee) ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Lucky Buys</h2>
                <button className={styles.infoBtn}>ⓘ</button>
              </div>
            </div>
            
            <div className={styles.luckyWrapper}>
              <div className={styles.luckyScroll}>
                {marqueeLuckyBuys.map((item, i) => (
                  <div key={`${item.id}-${i}`} className={styles.luckyCard}>
                    <div className={styles.luckyImgWrap}>
                      <img src={item.image} alt={item.name} className={styles.luckyImg} />
                    </div>
                    <div className={styles.luckyCollName}>
                      {item.type} <VerifiedIcon />
                    </div>
                    <div className={styles.luckyName}>{item.name}</div>
                    <div className={styles.luckyPriceRow}>
                      <span className={styles.luckyMulti}>NEW</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.centered}>
              <button className={styles.luckyBtn}>Show items</button>
            </div>
          </motion.section>

          {/* ── TOP COLLECTIONS ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Collections</h2>
              <TimeTabs value={collectionsTab} onChange={setCollectionsTab} />
            </div>
            <RankingList items={topCollectionsData.map((item, i) => {
              const isNumber = item.name.toLowerCase().includes('number') || item.name.toLowerCase().includes('dns');
              const pool = isNumber ? localGifts.filter(g => g.type === 'Anonymous Telegram Number') : localGifts;
              const g = pool.length > 0 ? pool[i % pool.length] : localGifts[i % localGifts.length];
              return { ...item, avatar: g.image };
            }).slice(0, collectionsShowAll ? undefined : 7)} />
            <div className={`${styles.centered} ${styles.mt24}`}>
              <button className={styles.seeAllBtn} onClick={() => setCollectionsShowAll(!collectionsShowAll)}>
                {collectionsShowAll ? 'Show Less' : 'See All'} <ChevronRightIcon />
              </button>
            </div>
          </motion.section>

          {/* ── FEATURED ── */}
          <motion.section 
            className={styles.bannerSection}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Featured</h2>
              </div>
            </div>
            <div className={styles.featuredScroll} data-featured-scroll onScroll={(e) => {
              const el = e.currentTarget;
              const idx = Math.round(el.scrollLeft / (el.children[0] as HTMLElement)?.offsetWidth || 1);
              setFeaturedIdx(idx);
            }}>
              {featuredImages.map(img => (
                <div key={img.id} className={styles.featuredCard}>
                  <div className={styles.featuredImgWrap}>
                    <img src={img.image} alt={img.name} className={styles.featuredImg} />
                    <div className={styles.featuredBadge}>Featured</div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.dots}>
              {featuredImages.map((_, i) => (
                <button key={i} className={`${styles.dot} ${i === featuredIdx ? styles.dotActive : ''}`} onClick={() => {
                  const el = document.querySelector('[data-featured-scroll]');
                  if (el) (el as HTMLElement).children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
                }} />
              ))}
            </div>
          </motion.section>

          {/* ── TOP TELEGRAM GIFTS ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Top Telegram Gifts</h2>
                <span className={styles.adBadge}>AD</span>
              </div>
              <TimeTabs value={giftsTab} onChange={setGiftsTab} />
            </div>
            <RankingList items={topGiftsData.map((item, i) => {
              const g = localGifts[i % localGifts.length];
              return { ...item, avatar: g.image };
            }).slice(0, giftsShowAll ? undefined : 7)} />
            <div className={`${styles.centered} ${styles.mt24}`}>
              <button className={styles.seeAllBtn} onClick={() => setGiftsShowAll(!giftsShowAll)}>
                {giftsShowAll ? 'Show Less' : 'See All'} <ChevronRightIcon />
              </button>
            </div>
          </motion.section>

          {/* ── TOP STICKERS ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Stickers</h2>
              <TimeTabs value={stickersTab} onChange={setStickersTab} />
            </div>
            <RankingList items={topStickersData.map((item, i) => {
              const g = localGifts[i % localGifts.length];
              return { ...item, avatar: g.image };
            }).slice(0, stickersShowAll ? undefined : 7)} />
            <div className={`${styles.centered} ${styles.mt24}`}>
              <button className={styles.seeAllBtn} onClick={() => setStickersShowAll(!stickersShowAll)}>
                {stickersShowAll ? 'Show Less' : 'See All'} <ChevronRightIcon />
              </button>
            </div>
          </motion.section>

          {/* ── TOP AUCTIONS ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Auctions</h2>
            </div>
            <div className={styles.giftGrid}>
              {shuffleGifts(localGifts).map(item => {
                const badge = ['HOT', 'RARE', 'NEW', 'SALE'][Math.floor(Math.random() * 4)];
                const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bcb', '#a66cff'];
                const gradient = `linear-gradient(135deg, ${colors[Math.floor(Math.random() * colors.length)]}, ${colors[Math.floor(Math.random() * colors.length)]})`;
                return (
                  <div key={item.id} className={styles.giftCard}>
                    <div className={styles.giftImgWrap}>
                      <img src={item.image} alt={item.name} className={styles.giftImg} />
                      <span className={styles.giftBadge} style={{ background: gradient }}>{badge}</span>
                      <span className={styles.giftShine} />
                    </div>
                    <div className={styles.giftName}>{item.name}</div>
                  </div>
                );
              })}
            </div>
            <div className={`${styles.centered} ${styles.mt24}`}>
              <button className={styles.seeAllBtn}>
                Show items
              </button>
            </div>
          </motion.section>

          {/* ── GIFT GALLERY ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Gift Gallery</h2>
            </div>
            <div className={styles.galleryGrid}>
              {shuffleGifts(localGifts).map((item, i) => {
                const seed = item.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
                const prices = ['125', '230', '100', '340', '75', '510', '45', '890'];
                const bgColors = ['#398888', '#3b3b40'];
                return (
                  <div key={item.id} className={styles.galleryCard}>
                    <div className={styles.galleryImgWrap} style={{ background: bgColors[i % 2] }}>
                      <div className={styles.galleryClover}><CloverIcon /></div>
                      <div className={styles.galleryOffchain}>
                        <OffchainIcon /> offchain
                      </div>
                      <img src={item.image} alt={item.name} className={styles.galleryMainImg} />
                    </div>
                    <div className={styles.galleryFooter}>
                      <div className={styles.galleryFooterTop}>
                        <div className={styles.galleryHeart}>
                          <HeartIcon /> {(seed % 20) + 1}
                        </div>
                        <div className={styles.galleryMore}>...</div>
                      </div>
                      <div className={styles.galleryName}>{item.name}</div>
                      <div className={styles.galleryPrice}>
                        <DiamondIcon size={12} /> {prices[seed % prices.length]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* ── EXPLORER ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Explorer</h2>
            </div>
            <div className={styles.explorerGrid}>
              {explorerImages.map(img => (
                <div key={img.id} className={styles.explorerCard}>
                  <div className={styles.explorerBannerWrap}>
                    <img src={img.image} alt={img.name} className={styles.explorerBannerImg} />
                  </div>
                  <div className={styles.explorerInfo}>
                    <div className={styles.explorerName}>{img.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ── ABOUT TON & NFT ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.aboutGrid}>
              {aboutTonData.map((item, i) => (
                <div key={item.id} className={styles.aboutCard}>
                  <div className={styles.aboutImgWrap}>
                    <img src={aboutImages[i % aboutImages.length].image} alt={item.title} className={styles.aboutImg} />
                  </div>
                  <h3 className={styles.aboutTitle}>{item.title}</h3>
                  <p className={styles.aboutDesc}>
                    {item.description} {item.link && <a href="#" className={styles.aboutLink}>{item.link}</a>}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        </main>

      </div>
    </>
  );
}

