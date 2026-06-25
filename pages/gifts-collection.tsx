import Head from 'next/head';
import { giftTypes } from '@/data/mock';
import { formatNumber } from '@/utils/formatters';
import Link from 'next/link';
import styles from '@/styles/Gifts.module.css';

export default function GiftsCollectionPage() {
  return (
    <>
      <Head>
        <title>Telegram Gifts Collection — Getgems</title>
        <meta name="description" content="Browse, collect, and trade all 114 Telegram Gift types on Getgems." />
      </Head>

      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Telegram Gifts</h1>
          <p className={styles.heroSubtitle}>
            Limited edition digital collectibles from Telegram. Send, collect, and display them on your profile.
          </p>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>1,187,351</span>
              <span className={styles.heroStatLabel}>Total Minted</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>114</span>
              <span className={styles.heroStatLabel}>Gift Types</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>520K+</span>
              <span className={styles.heroStatLabel}>Collectors</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.pageOuter}>
        <div className={styles.page}>
          <div className={styles.toolbar}>
            <input type="text" placeholder="Search gifts..." className={styles.searchInput} />
            <select className={styles.sortSelect}>
              <option>Popular</option>
              <option>A-Z</option>
              <option>Minted: High to Low</option>
              <option>Minted: Low to High</option>
            </select>
          </div>

          <div className={styles.grid}>
            {giftTypes.map((gift) => (
              <Link
                key={gift.slug}
                href={`/collection/gift_${gift.slug}`}
                className={styles.giftCard}
              >
                <div className={styles.giftImageWrap}>
                  <img
                    src={`https://nft.fragment.com/collection/${gift.slug}.webp`}
                    alt={gift.name}
                    className={styles.giftImage}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://nft.fragment.com/collection/vicecream.webp';
                    }}
                  />
                </div>
                <div className={styles.giftInfo}>
                  <h3 className={styles.giftName}>{gift.name}</h3>
                  <span className={styles.giftCount}>{formatNumber(gift.count)} minted</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
