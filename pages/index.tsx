import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import type { NextPageWithLayout } from './_app';
import { ConnectWallet } from '@/components/shared/ConnectWallet';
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
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.2 14.8L6 12.1l1.4-1.4 3.4 3.4 5.8-5.8L18 9.7l-7.2 7.1z" fill="#3cb3ff"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
  </svg>
);
const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12h18M3 6h18M3 18h18"/>
  </svg>
);
const ExploreIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
  </svg>
);
const GiftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
  </svg>
);
const StickerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
  </svg>
);
const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#ffa800' }}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const DiamondIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ color: '#3069ff' }}>
    <path d="M12 2L2 12l10 10 10-10L12 2z"/>
  </svg>
);
const TonCircleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#3069ff' }}>
    <circle cx="12" cy="12" r="12" fill="#3069ff"/>
    <path d="M12 4L6 10l6 10 6-10-6-6z" fill="#fff"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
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
  const [mobileMenu, setMobileMenu] = useState(false);

  // For marquee
  const marqueeLuckyBuys = [...luckyBuysData, ...luckyBuysData, ...luckyBuysData];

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
            <div className={styles.bannerScroll} onScroll={(e) => {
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
                <button key={i} className={`${styles.dot} ${i === bannerIdx ? styles.dotActive : ''}`} onClick={() => setBannerIdx(i)} />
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
                      {item.collectionName} {item.verified && <VerifiedIcon />}
                    </div>
                    <div className={styles.luckyName}>{item.name}</div>
                    <div className={styles.luckyPriceRow}>
                      <span className={styles.luckyMulti}>{item.multiplier}</span>
                      <span className={styles.luckyPrice}><DiamondIcon /> {item.price}</span>
                      {item.originalPrice && <span className={styles.luckyOrig}>{item.originalPrice}</span>}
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
            <RankingList items={topCollectionsData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>
                See All <ChevronRightIcon />
              </button>
            </div>
          </motion.section>

          {/* ── FEATURED AD / PROMO ── */}
          <motion.section 
            className={styles.section}
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={sectionVariants}
          >
            <div className={styles.featuredCard} style={{ background: '#181b28' }}>
              <div className={styles.featuredCardBody}>
                <div className={styles.featuredCardText}>
                  <h2 className={styles.featuredCardTitle}>Buy with Stars</h2>
                  <p className={styles.featuredCardDesc}>Support creators by purchasing items with Telegram Stars.</p>
                  <button className={`${styles.featuredCardBtn} ${styles.btnBlue}`}>Buy Stars</button>
                </div>
                <div className={styles.featuredCardGraphic}>⭐️</div>
              </div>
            </div>
            <div className={styles.dots} style={{ marginTop: 16 }}>
              <button className={`${styles.dot} ${styles.dotActive}`} />
              <button className={styles.dot} />
              <button className={styles.dot} />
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
            <RankingList items={topGiftsData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>
                See All <ChevronRightIcon />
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
            <RankingList items={topStickersData} />
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>
                See All <ChevronRightIcon />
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
              <div className={styles.tabs}>
                {['All', 'Usernames', 'Numbers'].map(t => (
                  <button key={t} className={`${styles.tab} ${auctionsTab === t ? styles.tabActive : ''}`} onClick={() => setAuctionsTab(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.auctionGrid}>
              {auctionsData.map(item => (
                <div key={item.id} className={styles.auctionCard}>
                  <div className={styles.auctionImgWrap}>
                    <img src={item.image} alt={item.name} className={styles.auctionImg} />
                    <div className={styles.auctionUsernameOverlay}>{item.name}</div>
                  </div>
                  <div className={styles.auctionMeta}>
                    <div className={styles.auctionTopRow}>
                      <div className={styles.auctionBidInfo}>
                        <span>{item.bids} BIDS</span>
                        <span>•</span>
                        <span>{item.timeLeft}</span>
                      </div>
                      <button className={styles.auctionMoreBtn}>⋮</button>
                    </div>
                    <div className={styles.auctionCollName}>
                      <img src={item.collectionAvatar} style={{ width: 14, height: 14, borderRadius: '50%' }} />
                      {item.collectionName} {item.verified && <VerifiedIcon />}
                    </div>
                    <div className={styles.auctionPriceRow}>
                      <div>
                        <div className={styles.auctionPrice}><DiamondIcon size={14} /> {item.nextBid}</div>
                        <div className={styles.auctionPriceLabel}>Next bid</div>
                      </div>
                      {item.buyNow && (
                        <div>
                          <div className={styles.auctionPrice}><DiamondIcon size={14} /> {item.buyNow}</div>
                          <div className={styles.auctionPriceLabel}>Buy Now</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.centered} style={{ marginTop: 24 }}>
              <button className={styles.seeAllBtn}>
                Show items
              </button>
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
            <div className={styles.explorerList}>
              {explorerData.map(item => (
                <div key={item.id} className={styles.explorerCard}>
                  <div className={styles.explorerBannerWrap}>
                    <img src={item.image} className={styles.explorerBannerImg} />
                  </div>
                  <div className={styles.explorerInfo}>
                    <img src={item.avatar} className={styles.explorerAvatar} />
                    <div>
                      <div className={styles.explorerName}>{item.name} {item.verified && <VerifiedIcon />}</div>
                      <div className={styles.explorerFloor}>Floor: <DiamondIcon /> {item.floor}</div>
                    </div>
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
              {aboutTonData.map(item => (
                <div key={item.id} className={styles.aboutCard}>
                  <div className={styles.aboutImgWrap}>
                    <img src={item.image} alt={item.title} className={styles.aboutImg} />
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

        {/* ── FOOTER ── */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerTop}>
              <Link href="/" className={styles.footerLogo}>
                <img src="https://s.getgems.io/nft/c/621b16131d227db08e9668d2/avatar/1645934524.png" alt="Getgems" style={{ width: 40, height: 40 }} />
              </Link>
              <p className={styles.footerDesc}>
                Getgems is an NFT marketplace on the TON blockchain where you can find Telegram usernames, numbers, animated gifts and unique digital art.
              </p>
              <div className={styles.socialRow}>
                <a href="#" className={styles.socialBtn}>Channel</a>
                <a href="#" className={styles.socialBtn}>Chat (EN)</a>
                <a href="#" className={styles.socialBtn}>Chat (RU)</a>
                <a href="#" className={styles.socialBtn}><TwitterIcon /> Twitter</a>
                <a href="#" className={styles.socialBtn}>Dune</a>
                <a href="#" className={styles.socialBtn}>GitHub</a>
              </div>
            </div>

            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>Explore</span>
                <Link href="#" className={styles.footerLink}>NFTs</Link>
                <Link href="#" className={styles.footerLink}>Collections</Link>
                <Link href="#" className={styles.footerLink}>Usernames</Link>
                <Link href="#" className={styles.footerLink}>Numbers</Link>
              </div>
              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>Useful</span>
                <Link href="#" className={styles.footerLink}>FAQ</Link>
                <Link href="#" className={styles.footerLink}>For Creators</Link>
                <Link href="#" className={styles.footerLink}>For Developers</Link>
                <Link href="#" className={styles.footerLink}>Public API</Link>
                <Link href="#" className={styles.footerLink}>Bug Bounty</Link>
              </div>
              <div className={styles.footerCol}>
                <span className={styles.footerColTitle}>Legal</span>
                <Link href="#" className={styles.footerLink}>Terms of Service</Link>
                <Link href="#" className={styles.footerLink}>Privacy Policy</Link>
                <Link href="#" className={styles.footerLink}>Lucky Buy Rules</Link>
              </div>
            </div>

            <div className={styles.footerBottom}>
              <span style={{ fontSize: 13, color: 'rgba(229, 229, 234, 0.4)' }}>© 2024 Getgems.io</span>
              <span className={styles.footerTon}>
                Based on <TonCircleIcon /> TON
              </span>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}

