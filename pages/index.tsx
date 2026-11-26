import Head from 'next/head';
import { useState, useRef, useCallback, useMemo, useEffect } from 'react';
import {
  topCollectionsData,
  topGiftsData,
  topStickersData,
  aboutTonData,
  RankingItem
} from '@/data/mock';
import { localGifts, shuffleGifts, aboutImages, explorerImages } from '@/data/gifts';
import { REAL_LUCKY_BUYS } from '@/data/luckyBuys';
import { PromoCarousel } from '@/components/home/PromoCarousel';
import { handleImageError } from '@/utils/imageFallback';
import styles from '@/styles/Home.module.css';

/* ── Micro Icons (Authentic 1:1 Getgems SVGs) ────────────── */
const VerifiedIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    className={styles.verifiedIcon}
    style={{ flexShrink: 0, verticalAlign: 'middle', display: 'inline-block' }}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.457.627c-.259.1-.495.315-.966.742-.223.202-.334.303-.458.378a1.5 1.5 0 0 1-.546.199c-.143.022-.293.016-.593.005-.636-.025-.954-.037-1.218.052a1.5 1.5 0 0 0-.831.698c-.134.244-.177.559-.263 1.19-.04.297-.061.446-.108.583a1.5 1.5 0 0 1-.29.503c-.096.11-.215.201-.452.385-.503.39-.755.585-.899.823a1.5 1.5 0 0 0-.188 1.07c.054.272.224.541.563 1.08.16.254.24.38.292.516a1.5 1.5 0 0 1 .101.572c-.003.145-.034.292-.098.585-.135.623-.202.934-.16 1.209.058.37.251.705.543.94.217.174.52.271 1.127.466.285.091.428.137.555.207a1.5 1.5 0 0 1 .445.373c.091.113.161.246.3.511.298.564.446.846.655 1.029a1.5 1.5 0 0 0 1.02.371c.278-.006.573-.126 1.163-.367.277-.114.416-.17.559-.198a1.5 1.5 0 0 1 .58 0c.143.028.282.085.56.198.589.24.884.361 1.162.367a1.5 1.5 0 0 0 1.02-.371c.209-.183.357-.465.654-1.029.14-.265.21-.398.301-.51a1.5 1.5 0 0 1 .445-.374c.127-.07.27-.116.556-.207.606-.195.91-.292 1.126-.466a1.5 1.5 0 0 0 .543-.94c.042-.275-.025-.587-.16-1.209-.063-.293-.095-.44-.098-.585a1.5 1.5 0 0 1 .1-.572c.053-.135.133-.262.293-.516.34-.539.51-.808.563-1.08a1.5 1.5 0 0 0-.188-1.07c-.144-.238-.396-.433-.9-.823-.236-.184-.355-.276-.45-.385a1.5 1.5 0 0 1-.29-.503c-.048-.137-.068-.286-.109-.583-.086-.631-.129-.946-.263-1.19a1.5 1.5 0 0 0-.831-.698c-.264-.09-.582-.077-1.218-.052-.3.011-.45.017-.593-.005a1.5 1.5 0 0 1-.546-.199c-.124-.075-.235-.176-.458-.378-.471-.427-.707-.641-.966-.742a1.5 1.5 0 0 0-1.086 0M11.03 7.03a.75.75 0 0 0-1.06-1.06L7 8.94 5.78 7.72a.75.75 0 1 0-1.06 1.06l1.75 1.75a.75.75 0 0 0 1.06 0z"
      fill="#0098EA"
    />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);

const TonIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    style={{ verticalAlign: 'middle', flexShrink: 0, marginTop: -1, display: 'inline-block' }}
  >
    <path
      fill="#0098EA"
      d="M10.6436 1.81348C11.3477 1.81348 11.7002 1.81355 12.0186 1.91211C12.3004 1.99927 12.5624 2.14203 12.7881 2.33203C13.043 2.54658 13.2336 2.84324 13.6143 3.43555L15.2949 6.0498C15.5464 6.44102 15.6718 6.63689 15.7061 6.84277C15.7362 7.02438 15.7165 7.21078 15.6484 7.38184C15.5713 7.57573 15.407 7.74043 15.0781 8.06934L8.83203 14.3145C8.54099 14.6056 8.39543 14.7512 8.22754 14.8057C8.0797 14.8537 7.9203 14.8537 7.77246 14.8057C7.60461 14.751 7.4591 14.6054 7.16797 14.3145L0.922852 8.06934C0.593733 7.74038 0.428683 7.57576 0.351562 7.38184C0.283559 7.21078 0.263855 7.02437 0.293945 6.84277C0.328178 6.63706 0.453662 6.441 0.705078 6.0498L2.38574 3.43457C2.76635 2.84256 2.95706 2.54656 3.21191 2.33203C3.43761 2.14206 3.69961 1.99927 3.98145 1.91211C4.30001 1.81355 4.65229 1.81348 5.35645 1.81348H10.6436ZM10.1436 3.87598C10.0578 3.64398 9.7285 3.64398 9.64258 3.87598L9.04883 5.48047C9.03122 5.52788 9.00353 5.57067 8.96777 5.60645C8.93195 5.64227 8.88929 5.67085 8.8418 5.68848L7.2373 6.28223C7.00514 6.36815 7.00514 6.69631 7.2373 6.78223L8.8418 7.37598C8.88918 7.3936 8.93202 7.42128 8.96777 7.45703C9.00368 7.49293 9.03121 7.53636 9.04883 7.58398L9.64258 9.1875C9.72834 9.41966 10.0576 9.41966 10.1436 9.1875L10.7363 7.58398C10.7539 7.53636 10.7825 7.49293 10.8184 7.45703C10.8541 7.42128 10.8969 7.39359 10.9443 7.37598L12.5488 6.78223C12.781 6.69647 12.781 6.36815 12.5488 6.28223L10.9443 5.68848C10.8968 5.67086 10.8542 5.6423 10.8184 5.60645C10.7825 5.57058 10.7539 5.52802 10.7363 5.48047L10.1436 3.87598Z"
    />
  </svg>
);

const CloverIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0-4 4 4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0 4-4 4 4 0 0 0 4-4 4 4 0 0 0 4-4 4 4 0 0 0 4-4z"/>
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

/* ── Reusable Ranking List Component ─────────────────────────── */
const RankingList = ({ items }: { items: RankingItem[] }) => (
  <div className={styles.rankingGrid}>
    {items.map((item, i) => (
      <div key={item.rank || item.name} className={styles.rankingRow}>
        <div className={styles.rankNum}>{i + 1}</div>
        <div className={styles.rankAvatarWrap}>
          <img
            src={item.avatar}
            alt={item.name}
            className={styles.rankAvatar}
            onError={handleImageError}
            loading="lazy"
          />
        </div>
        <div className={styles.rankInfo}>
          <div className={styles.rankNameRow}>
            <span className={styles.rankName}>{item.name}</span>
            {item.verified && <VerifiedIcon />}
          </div>
          <div className={styles.rankSubtitle}>
            {item.subtitle ? item.subtitle : (
              <span className={styles.rankFloor}>
                Floor: <TonIcon /> {item.floor}
              </span>
            )}
          </div>
        </div>
        <div className={styles.rankStats}>
          <div className={styles.rankVol}>
            <TonIcon size={14} /> {item.volume}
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
  const [collectionsTab, setCollectionsTab] = useState('1 day');
  const [giftsTab, setGiftsTab] = useState('1 day');
  const [stickersTab, setStickersTab] = useState('1 day');
  const [auctionsShowAll, setAuctionsShowAll] = useState(false);
  const [collectionsShowAll, setCollectionsShowAll] = useState(false);
  const [giftsShowAll, setGiftsShowAll] = useState(false);
  const [stickersShowAll, setStickersShowAll] = useState(false);
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [galleryCount, setGalleryCount] = useState(16);
  const gallerySentinelRef = useRef<HTMLDivElement>(null);
  const shuffledGallery = useMemo(() => shuffleGifts(localGifts), []);

  const loadMoreGallery = useCallback(() => {
    setGalleryCount((prev) => Math.min(prev + 16, 200));
  }, []);

  useEffect(() => {
    const sentinel = gallerySentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMoreGallery();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMoreGallery]);

  // For marquee: official Lucky Buys loop (curated items duplicated for continuous loop)
  const marqueeLuckyBuys = useMemo(() => [...REAL_LUCKY_BUYS, ...REAL_LUCKY_BUYS], []);

  return (
    <>
      <Head>
        <title>Getgems — NFT Marketplace on TON</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        <div className={styles.main}>

          {/* ── AUTHENTIC ILLUSTRATED TOP PROMO CAROUSEL (ZERO BROKEN IMAGES) ── */}
          <section className={styles.bannerSection}>
            <PromoCarousel />
          </section>

          {/* ── LUCKY BUYS (Marquee) ── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Lucky Buys</h2>
                <div className={styles.pageHeaderTooltip} title="Offers with huge discounts">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 3.4A6.6 6.6 0 0 0 3.4 10a6.6 6.6 0 1 0 13.2 0A6.6 6.6 0 0 0 10 3.4M1.6 10A8.4 8.4 0 0 1 10 1.6a8.4 8.4 0 0 1 8.4 8.4 8.4 8.4 0 0 1-8.4 8.4A8.4 8.4 0 0 1 1.6 10" fill="currentColor"/>
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 9.6a.9.9 0 0 1 .9.9v3a.9.9 0 0 1-1.8 0v-3a.9.9 0 0 1 .9-.9" fill="currentColor"/>
                    <path d="M11 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </div>
            
            <div className={styles.luckyWrapper}>
              <div className={styles.luckyScroll}>
                {marqueeLuckyBuys.map((item, i) => (
                  <a
                    key={`${item.id}-${i}`}
                    href={item.href}
                    className={styles.luckyCard}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={styles.luckyImgWrap}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.luckyImg}
                        onError={handleImageError}
                        loading="lazy"
                      />
                    </div>
                    <div className={styles.luckyCollName}>
                      <span>{item.collection}</span>
                      <VerifiedIcon />
                    </div>
                    <div className={styles.luckyName}>{item.name}</div>
                    <div className={styles.luckyPriceRow}>
                      <span className={`${styles.luckyMulti} ${item.isGreenMultiplier ? styles.luckyMultiGreen : ''}`}>
                        {item.multiplier}
                      </span>
                      <span className={styles.luckyPrice}>
                        <TonIcon size={14} />
                        <span>{item.priceTon}</span>
                      </span>
                      <span className={styles.luckyOrig}>
                        <span>{item.strikePriceTon}</span>
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div className={styles.centered}>
              <button className={styles.luckyBtn}>Show items</button>
            </div>
          </section>

          {/* ── TOP COLLECTIONS ── */}
          <section className={styles.section}>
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
          </section>

          {/* ── FEATURED ── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <div className={styles.sectionTitleRow}>
                <h2 className={styles.sectionTitle}>Featured</h2>
                <span className={styles.adBadge}>Ad promo</span>
              </div>
            </div>

            {/* Carousel track */}
            <div
              className={styles.featuredScroll}
              onScroll={(e) => {
                const el = e.currentTarget;
                const idx = Math.round(el.scrollLeft / (el.clientWidth + 12));
                setFeaturedIdx(idx);
              }}
            >
              {[
                { src: '/featured1.jpg', alt: 'Save 30% on Stars' },
                { src: '/featured2.jpg', alt: 'Add GRAM to your balance' },
                { src: '/featured3.jpg', alt: "Pay only 1% of Gift's price" },
              ].map((item, i) => (
                <div key={i} className={styles.promoCard}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={styles.promoImg}
                    onError={handleImageError}
                  />
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className={styles.dots} style={{ marginTop: '12px' }}>
              {[0, 1, 2].map(i => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === featuredIdx ? styles.dotActive : ''}`}
                  onClick={() => setFeaturedIdx(i)}
                />
              ))}
            </div>
          </section>

          {/* ── TOP TELEGRAM GIFTS ── */}
          <section className={styles.section}>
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
          </section>

          {/* ── TOP STICKERS ── */}
          <section className={styles.section}>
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
          </section>

          {/* ── TOP AUCTIONS ── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Top Auctions</h2>
            </div>
            <div className={styles.giftGrid}>
              {shuffleGifts(localGifts).slice(0, auctionsShowAll ? undefined : 6).map(item => {
                const badge = ['HOT', 'RARE', 'NEW', 'SALE'][Math.floor(Math.random() * 4)];
                const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bcb', '#a66cff'];
                const gradient = `linear-gradient(135deg, ${colors[Math.floor(Math.random() * colors.length)]}, ${colors[Math.floor(Math.random() * colors.length)]})`;
                return (
                  <div key={item.id} className={styles.giftCard}>
                    <div className={styles.giftImgWrap}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.giftImg}
                        onError={handleImageError}
                        loading="lazy"
                      />
                      <span className={styles.giftBadge} style={{ background: gradient }}>{badge}</span>
                      <span className={styles.giftShine} />
                    </div>
                    <div className={styles.giftName}>{item.name}</div>
                  </div>
                );
              })}
            </div>
            <div className={`${styles.centered} ${styles.mt24}`}>
              <button className={styles.seeAllBtn} onClick={() => setAuctionsShowAll(!auctionsShowAll)}>
                {auctionsShowAll ? 'Show Less' : 'Show items'} <ChevronRightIcon />
              </button>
            </div>
          </section>

          {/* ── GIFT GALLERY ── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Gift Gallery</h2>
            </div>
            <div className={styles.galleryGrid}>
              {shuffledGallery.slice(0, galleryCount).map((item) => {
                const seed = item.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
                const prices = ['125', '230', '100', '340', '75', '510', '45', '890'];
                return (
                  <div key={item.id} className={styles.galleryCard}>
                    <div className={styles.galleryImgWrap}>
                      <div className={styles.galleryClover}><CloverIcon /></div>
                      <div className={styles.galleryOffchain}>
                        <OffchainIcon /> offchain
                      </div>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.galleryMainImg}
                        onError={handleImageError}
                        loading="lazy"
                      />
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
                        <TonIcon size={12} /> {prices[seed % prices.length]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {galleryCount < Math.min(localGifts.length, 200) && (
              <div ref={gallerySentinelRef} style={{ height: 1 }} />
            )}
          </section>

          {/* ── EXPLORER ── */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Explorer</h2>
            </div>
            <div className={styles.explorerGrid}>
              {explorerImages.map(img => (
                <div key={img.id} className={styles.explorerCard}>
                  <div className={styles.explorerBannerWrap}>
                    <img
                      src={img.image}
                      alt={img.name}
                      className={styles.explorerBannerImg}
                      onError={handleImageError}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.explorerInfo}>
                    <div className={styles.explorerName}>{img.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── ABOUT TON & NFT ── */}
          <section className={styles.section}>
            <div className={styles.aboutGrid}>
              {aboutTonData.map((item, i) => (
                <div key={item.id} className={styles.aboutCard}>
                  <div className={styles.aboutImgWrap}>
                    <img
                      src={aboutImages[i % aboutImages.length].image}
                      alt={item.title}
                      className={styles.aboutImg}
                      onError={handleImageError}
                      loading="lazy"
                    />
                  </div>
                  <h3 className={styles.aboutTitle}>{item.title}</h3>
                  <p className={styles.aboutDesc}>
                    {item.description} {item.link && <a href="#" className={styles.aboutLink}>{item.link}</a>}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
