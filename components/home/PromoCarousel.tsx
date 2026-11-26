import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import styles from './PromoCarousel.module.css';

export interface PictureBannerItem {
  id: string;
  href: string;
  image: string;
  badge?: string;
  headline: string;
  subtitle: string;
  fallbackGradient?: string;
}

export const OFFICIAL_BANNERS: PictureBannerItem[] = [
  {
    id: 'numbers',
    href: '/collection/EQAOQdwdw8kGftJCSFgOErM1mBjYPe4DBPq8-AhF6vr9si5N',
    image: 'https://i.getgems.io/1eN-VTrHh0vzFHrbu1CKNMr_K48aVE5ozirhMXkVb00/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9wdWJxeHpmbHpwMDJ2dGhjeHVkcTd0dTM6ZW4vMjg2MTIvQW5vbnltb3VzX1RlbGVncmFtX051bWJlcnNfYmFubmVyXzljZDk3YjFjOGUucG5n.jpg',
    headline: '1% TRADING FEE',
    subtitle: 'Offers, auctions, deals and fixed-price sales',
    fallbackGradient: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)',
  },
  {
    id: 'deals',
    href: '/market?tab=deals',
    image: 'https://i.getgems.io/k7Gn5vNmH3y9VuxBFcU7z4gqGwJ97bCCl5qEmsy4EGI/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi94eTl1eGJocDFza29hd3QxcmpxMzk5NHM6ZW4vMjkzMDUvRGVhbHNfb25fR2V0Z2Vtc18zODc4MWNkNWY1LnBuZw.jpg',
    headline: 'OFFER NFT TRADES',
    subtitle: 'Propose a trade involving your NFTs & add Gram to balance the deal',
    fallbackGradient: 'linear-gradient(135deg, #5BA4F5 0%, #3B82F6 100%)',
  },
  {
    id: 'bundles',
    href: '/market?tab=bundles',
    image: 'https://i.getgems.io/UAVHdqTvy5vwv4k33n4SartOYKVzOXV146ej3RCyFKg/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi92YTN4YjJjamhrZThsa21zMTJteWd2ZDE6ZW4vMTQ1ODIvQnVuZGxlc19iYW5uZXJfZGE0YjE3ZTBiMS5wbmc.jpg',
    headline: 'BUNDLES',
    subtitle: 'Add gifts or NFTs into a bundle and sell on Getgems',
    fallbackGradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
  },
  {
    id: 'mythmask',
    href: '/collection/EQAl7z15dToc3k4Znk77i9laWPU3HvNXkwhn76fgHcUi9YSa/EQf_tg_gift_______________________8w5pCMAAFyXHyO',
    image: 'https://i.getgems.io/KRSHOiV3YNLCWvlU7gOGjgKKifJs0YX_hOVa7WirJf4/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9rdDFmNWVvdm9hY2l2emxpdzR4a3pvODA6ZW4vMjk1NjkvTHVja3lfYnV5X015dGhfTWFza185NDgxMl9jZmFmYzQxZjI4LnBuZw.jpg',
    headline: 'MYTH MASK #94812',
    subtitle: 'Grab Telegram Gifts for less with Lucky Buy',
    fallbackGradient: 'linear-gradient(135deg, #F3E8FF 0%, #E9D5FF 100%)',
  },
  {
    id: 'stars',
    href: '/purchase-stars',
    image: 'https://i.getgems.io/6zSX7xs7bvJ0lXSWHSR6BnAiC1wUoQrK6PaHo9Qjrn4/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9jeTd1Zjh1bWZucWFmMmh6cmZ4eHY5dG06ZW4vMTc1MjQvMzBfc3RhcnNfOGJlZDczZGM1NC5wbmc.jpg',
    badge: 'LAUNCHPAD',
    headline: 'TG STARS ON GETGEMS',
    subtitle: 'Get Stars 30% cheaper than inside Telegram',
    fallbackGradient: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)',
  },
  {
    id: 'swap',
    href: '/swap',
    image: 'https://i.getgems.io/KRSHOiV3YNLCWvlU7gOGjgKKifJs0YX_hOVa7WirJf4/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9rdDFmNWVvdm9hY2l2emxpdzR4a3pvODA6ZW4vMjk1NjkvTHVja3lfYnV5X015dGhfTWFza185NDgxMl9jZmFmYzQxZjI4LnBuZw.jpg',
    badge: 'NEW',
    headline: 'SWAP CRYPTO TO TON',
    subtitle: 'Cross-chain bridge for BTC, ETH, SOL, USDT directly to Toncoin',
    fallbackGradient: 'linear-gradient(135deg, #EBF5FF 0%, #DBEAFE 100%)',
  },
];

export function PromoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const itemWidth = el.clientWidth;
    if (itemWidth > 0) {
      const idx = Math.round(el.scrollLeft / itemWidth);
      setActiveIndex(Math.min(Math.max(0, idx), OFFICIAL_BANNERS.length - 1));
    }
  };

  const scrollToSlide = (i: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: width * i,
        behavior: 'smooth',
      });
      setActiveIndex(i);
    }
  };

  return (
    <section className={styles.sliderContainer}>
      <div
        className={styles.horizontalScroll}
        ref={scrollRef}
        onScroll={handleScroll}
      >
        <div className={styles.sliderCol}>
          {OFFICIAL_BANNERS.map((banner) => (
            <div key={banner.id} className={styles.slide}>
              <Link href={banner.href} className={styles.pictureBanner}>
                <div
                  className={styles.pictureBannerMedia}
                  style={{ background: banner.fallbackGradient }}
                >
                  <img
                    src={banner.image}
                    alt={banner.headline}
                    className={styles.bannerImg}
                    loading="lazy"
                    onError={(e) => {
                      // Fallback: hide broken image so background gradient shines
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  {banner.badge && (
                    <span className={styles.pictureBannerBadge}>
                      {banner.badge}
                    </span>
                  )}
                </div>
                <div className={styles.pictureBannerInfo}>
                  <div className={styles.pictureBannerHeadline}>
                    {banner.headline}
                  </div>
                  <div className={styles.pictureBannerSubtitle}>
                    {banner.subtitle}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots Indicator */}
      <div className={styles.dotsWrap}>
        {OFFICIAL_BANNERS.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
            onClick={() => scrollToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
