import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import type { NextPageWithLayout } from './_app';
import {
  banners,
  topCollectionsData,
  topGiftsData,
  topStickersData,
  luckyBuysData,
  auctionsData,
  explorerData,
  aboutTonData,
  RankingItem
} from '@/data/mock';
import styles from '@/styles/Home.module.css';

/* ── Micro Icons ─────────────────────────────────────────── */
const VerifiedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="12" fill="#3069ff" />
    <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DiamondIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
    <path d="M10 2L2 8l8 10 8-10-8-6z" fill="#3cb3ff" />
    <path d="M2 8h16" stroke="#1a8fd1" strokeWidth="0.5" />
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);
const ExploreIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const GiftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);
const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const StarOutlineIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const TelegramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.88 13.617l-2.967-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.835.942z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.216.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);
const DuneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" opacity="0.3"/>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
  </svg>
);
const HammerIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#3cb3ff' }}>
    <path d="M13.5 12l7.07-7.07-1.41-1.42L12 10.59l-5.66-5.66-1.42 1.42L12 13.41 13.5 12zM6 19v2h12v-2H6z"/>
  </svg>
);
const HeartIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

/* ── Getgems Logo SVG ────────────────────────────────────── */
const GetgemsLogo = () => (
  <svg width="30" height="30" viewBox="0 0 40 40" fill="none">
    <path d="M20 4L8 14v12l12 10 12-10V14L20 4z" fill="white" opacity="0.9"/>
    <path d="M14 18l6 5 6-5" stroke="#09090a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 9l8 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    <path d="M20 9l-8 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

/* ── Ranking List ────────────────────────────────────────── */
const RankingList = ({ data }: { data: RankingItem[] }) => (
  <div className={styles.rankingList}>
    {data.slice(0, 5).map((item) => (
      <div key={item.rank} className={styles.rankingRow}>
        <div className={styles.rankNum}>{item.rank}</div>
        <div className={styles.rankAvatarWrap}>
          <img src={item.avatar} alt={item.name} className={styles.rankAvatar} />
        </div>
        <div className={styles.rankInfo}>
          <div className={styles.rankNameRow}>
            <span className={styles.rankName}>{item.name}</span>
            {item.verified && <VerifiedIcon />}
          </div>
          {item.subtitle && <div className={styles.rankSubtitle}>{item.subtitle}</div>}
          <div className={styles.rankFloor}>Floor: {item.floor}</div>
        </div>
        <div className={styles.rankStats}>
          <div className={styles.rankVol}>
            <DiamondIcon size={13} /> {item.volume}
          </div>
          {item.change && (
            <div className={`${styles.rankChange} ${item.isRedChange ? styles.red : styles.green}`}>
              {item.change}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);

/* ── Time Tabs ───────────────────────────────────────────── */
const TimeTabs = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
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
  const [mobileMenu, setMobileMenu] = useState(false);

  const featuredPromos = [
    {
      id: 'stars',
      title: 'Save 30% on Stars',
      desc: 'Buy Stars 30% cheaper than inside Telegram',
      btnLabel: '↗ Get Stars',
      btnClass: styles.btnOrange,
      bg: '#1a1a1c',
      graphic: '⭐',
    },
    {
      id: 'gram',
      title: 'Add GRAM to your balance',
      desc: 'Buy GRAM via the P2P Market in Wallet',
      btnLabel: '↗ Open',
      btnClass: styles.btnBlue,
      bg: '#0d1a2e',
      graphic: '💎',
    },
    {
      id: 'lucky',
      title: 'Pay only 1% of Gift\'s price',
      desc: 'Buy offchain gifts & stickers via Lucky Buy',
      btnLabel: '↗ Lucky Buy',
      btnClass: styles.btnGreen,
      bg: '#0d1f0d',
      graphic: '🍀',
    },
  ];

  return (
    <>
      <Head>
        <title>Getgems — TON NFT Marketplace</title>
        <meta name="description" content="First NFT marketplace of The Open Network blockchain (GRAM). Create, trade and collect everything with ease." />
      </Head>

      <div className={styles.root}>

        {/* ── HEADER ──────────────────────────────────────── */}
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.logo}>
              <GetgemsLogo />
            </Link>

            <div className={styles.headerRight}>
              <button className={styles.iconBtn} aria-label="Search"><SearchIcon /></button>
              <button className={styles.iconBtn} aria-label="Notifications"><BellIcon /></button>
              <button className={styles.iconBtn} aria-label="Cart"><CartIcon /></button>
              <div className={styles.avatarBtn}>
                <img
                  src="https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png"
                  alt="avatar"
                  className={styles.avatarImg}
                />
              </div>
              <button className={styles.iconBtn} aria-label="Menu" onClick={() => setMobileMenu(!mobileMenu)}>
                <MenuIcon />
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className={styles.navTabsWrap}>
            <div className={styles.navTabs}>
              <Link href="/top-collections" className={`${styles.navTab} ${styles.navTabActive}`}>
                <ExploreIcon /> Explore
              </Link>
              <Link href="/gifts-collection" className={styles.navTab}>
                <GiftIcon /> Gifts
              </Link>
              <Link href="/top-stickers" className={styles.navTab}>
                <MoonIcon /> Stickers
              </Link>
              <Link href="/purchase-stars" className={styles.navTabIcon}>
                <StarOutlineIcon />
              </Link>
            </div>
          </div>
        </header>

        {/* ── PAGE BODY ───────────────────────────────────── */}
        <main className={styles.main}>

          {/* ── HERO BANNERS ──────────────────────────────── */}
          <section className={styles.bannerSection}>
            <div className={styles.bannerScroll}>
              {banners.map((b, i) => (
                <div
                  key={b.id}
                  className={styles.bannerCard}
                  onClick={() => setBannerIdx(i)}
                >
                  <div className={styles.bannerImgWrap}>
                    <img
                      src={b.image}
                      alt={b.title}
                      className={styles.bannerImg}
                      referrerPolicy="no-referrer"
                    />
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
                <button
                  key={i}
                  className={`${styles.dot} ${bannerIdx === i ? styles.dotActive : ''}`}
                  onClick={() => setBannerIdx(i)}
                  aria-label={`Banner ${i + 1}`}
                />
              ))}
            </div>
          </section>

          {/* ── LUCKY BUYS ────────────────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Lucky Buys</h2>
                <button className={styles.infoBtn} aria-label="Info">ⓘ</button>
              </div>
            </div>
            <div className={styles.luckyScroll}>
              {[...luckyBuysData, ...luckyBuysData].map((item, idx) => (
                <div key={`${item.id}-${idx}`} className={styles.luckyCard}>
                  <div className={styles.luckyImgWrap}>
                    <img src={item.image} alt={item.name} className={styles.luckyImg} referrerPolicy="no-referrer" />
                  </div>
                  <div className={styles.luckyCollName}>
                    {item.collectionName} {item.verified && <VerifiedIcon />}
                  </div>
                  <div className={styles.luckyName}>{item.name}</div>
                  <div className={styles.luckyPriceRow}>
                    <span className={styles.luckyMulti}>{item.multiplier}</span>
                    <span className={styles.luckyPrice}><DiamondIcon size={12} /> {item.price}</span>
                    {item.originalPrice && <span className={styles.luckyOrig}>{item.originalPrice}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.centered}>
              <button className={styles.luckyBtn}>
                <DiamondIcon size={14} /> Show items for Lucky Buy
              </button>
            </div>
          </section>

          {/* ── TOP COLLECTIONS ───────────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Top Collections</h2>
                <button className={styles.infoBtn} aria-label="Info">ⓘ</button>
              </div>
              <TimeTabs value={collectionsTab} onChange={setCollectionsTab} />
            </div>
            <RankingList data={topCollectionsData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>See All &gt;</button>
            </div>
          </section>

          {/* ── FEATURED (Ad promo) ───────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Featured</h2>
                <span className={styles.adBadge}>Ad promo</span>
              </div>
            </div>
            <div className={styles.featuredCard} style={{ background: featuredPromos[featuredIdx].bg }}>
              <div className={styles.featuredCardBody}>
                <div className={styles.featuredCardText}>
                  <div className={styles.featuredCardTitle}>{featuredPromos[featuredIdx].title}</div>
                  <div className={styles.featuredCardDesc}>{featuredPromos[featuredIdx].desc}</div>
                </div>
                <div className={styles.featuredCardGraphic}>{featuredPromos[featuredIdx].graphic}</div>
              </div>
              <button className={`${styles.featuredCardBtn} ${featuredPromos[featuredIdx].btnClass}`}>
                {featuredPromos[featuredIdx].btnLabel}
              </button>
            </div>
            <div className={styles.dots} style={{ marginTop: 16 }}>
              {featuredPromos.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${featuredIdx === i ? styles.dotActive : ''}`}
                  onClick={() => setFeaturedIdx(i)}
                  aria-label={`Promo ${i + 1}`}
                />
              ))}
            </div>
          </section>

          {/* ── TOP TELEGRAM GIFTS ────────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Telegram Gifts</h2>
              <TimeTabs value={giftsTab} onChange={setGiftsTab} />
            </div>
            <RankingList data={topGiftsData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>See All &gt;</button>
            </div>
          </section>

          {/* ── TOP STICKERS ──────────────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Stickers</h2>
              <TimeTabs value={stickersTab} onChange={setStickersTab} />
            </div>
            <RankingList data={topStickersData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>See All &gt;</button>
            </div>
          </section>

          {/* ── TOP AUCTIONS ──────────────────────────────── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top auctions</h2>
              <div className={styles.tabs}>
                {['All', 'Usernames', 'Numbers'].map(t => (
                  <button
                    key={t}
                    className={`${styles.tab} ${auctionsTab === t ? styles.tabActive : ''}`}
                    onClick={() => setAuctionsTab(t)}
                  >{t}</button>
                ))}
              </div>
            </div>
            <div className={styles.auctionGrid}>
              {auctionsData.map(item => (
                <div key={item.id} className={styles.auctionCard}>
                  <div className={styles.auctionImgWrap}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className={styles.auctionImg}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {item.name.startsWith('@') && (
                      <div className={styles.auctionUsernameOverlay}>{item.name}</div>
                    )}
                  </div>
                  <div className={styles.auctionMeta}>
                    <div className={styles.auctionTopRow}>
                      <div className={styles.auctionBidInfo}>
                        <HeartIcon />{item.bids > 0 ? ` ${item.bids}` : ''}
                        &nbsp;&nbsp;
                        <HammerIcon /> {item.timeLeft}
                      </div>
                      <button className={styles.auctionMoreBtn}>···</button>
                    </div>
                    <div className={styles.auctionCollName}>
                      {item.collectionName} {item.verified && <VerifiedIcon />}
                    </div>
                    <div className={styles.auctionName}>{item.name}</div>
                    <div className={styles.auctionPriceRow}>
                      <div>
                        <div className={styles.auctionPrice}>
                          <DiamondIcon size={13} /> {item.buyNow || item.nextBid}
                        </div>
                        <div className={styles.auctionPriceLabel}>{item.buyNow ? 'Buy Now' : 'Next bid'}</div>
                      </div>
                      {item.buyNow && (
                        <div style={{ textAlign: 'right' }}>
                          <div className={styles.auctionPrice}>
                            <DiamondIcon size={13} /> {item.nextBid}
                          </div>
                          <div className={styles.auctionPriceLabel}>Next bid</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── EXPLORER ──────────────────────────────────── */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 20 }}>Explorer</h2>
            <div className={styles.explorerList}>
              {explorerData.map(item => (
                <div key={item.id} className={styles.explorerCard}>
                  <div className={styles.explorerBannerWrap}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className={styles.explorerBannerImg}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className={styles.explorerInfo}>
                    <img src={item.avatar} alt={item.name} className={styles.explorerAvatar} />
                    <div>
                      <div className={styles.explorerName}>
                        {item.name} {item.verified && <VerifiedIcon />}
                      </div>
                      <div className={styles.explorerFloor}>Floor: {item.floor}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>Show more</button>
            </div>
          </section>

          {/* ── ABOUT TON & NFT ───────────────────────────── */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle} style={{ marginBottom: 20 }}>About TON &amp; NFT</h2>
            <div className={styles.aboutScroll}>
              {aboutTonData.map(item => (
                <div key={item.id} className={styles.aboutCard}>
                  <div className={styles.aboutImgWrap}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className={styles.aboutImg}
                      onError={(e) => {
                        e.currentTarget.src = 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png';
                      }}
                    />
                  </div>
                  <div className={styles.aboutTitle}>{item.title}</div>
                  <div className={styles.aboutDesc}>
                    {item.description}{' '}
                    {item.link && <a href="#" className={styles.aboutLink}>{item.link}</a>}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>

        {/* ── FOOTER ──────────────────────────────────────── */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerTop}>
              <Link href="/" className={styles.footerLogo}>
                <GetgemsLogo />
              </Link>
              <p className={styles.footerDesc}>
                Welcome to the largest NFT marketplace based on The Open Network. Make yourself at home among other NFT enthusiasts.
              </p>
              <div className={styles.socialRow}>
                <a href="https://t.me/getgems" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                  <TelegramIcon /> Channel
                </a>
                <a href="https://twitter.com/getgems_io" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                  <TwitterIcon /> Twitter
                </a>
                <a href="https://github.com/getgems" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                  <GithubIcon /> GitHub
                </a>
                <a href="https://dune.com" target="_blank" rel="noopener noreferrer" className={styles.socialBtn}>
                  <DuneIcon /> Dune
                </a>
              </div>
            </div>

            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <div className={styles.footerColTitle}>Marketplace</div>
                <a href="#" className={styles.footerLink}>Pearls</a>
                <a href="#" className={styles.footerLink}>Brand</a>
                <a href="#" className={styles.footerLink}>For NFT Creators</a>
                <a href="#" className={styles.footerLink}>Terms</a>
                <a href="#" className={styles.footerLink}>Privacy Policy</a>
              </div>
              <div className={styles.footerCol}>
                <div className={styles.footerColTitle}>Contacts</div>
                <a href="#" className={styles.footerLink}>Support Bot</a>
                <a href="mailto:support@getgems.io" className={styles.footerLink}>support@getgems.io</a>
              </div>
            </div>

            <div className={styles.footerBottom}>
              <span className={styles.footerTon}>
                Based on <DiamondIcon size={14} /> TON
              </span>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}

Home.noLayout = true;
