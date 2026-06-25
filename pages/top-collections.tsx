import Head from 'next/head';
import Link from 'next/link';
import { topCollections } from '@/data/mock';
import { formatPrice, formatNumber } from '@/utils/formatters';
import styles from '@/styles/TopCollections.module.css';

export default function TopCollectionsPage() {
  return (
    <>
      <Head>
        <title>Top Collections — Getgems</title>
        <meta name="description" content="Top NFT collections on Getgems ranked by trading volume." />
      </Head>
      <div className={styles.pageOuter}>
        <div className={styles.page}>
          <div className={styles.header}>
            <h1 className={styles.title}>Top Collections</h1>
            <div className={styles.filters}>
              <button className={`${styles.filterBtn} ${styles.filterBtnActive}`}>All time</button>
              <button className={styles.filterBtn}>30 days</button>
              <button className={styles.filterBtn}>7 days</button>
              <button className={styles.filterBtn}>1 day</button>
            </div>
          </div>

          <div className={styles.table}>
            <div className={styles.tableHeader}>
              <span className={styles.colRank}>#</span>
              <span>Collection</span>
              <span className={styles.colVolume}>Volume</span>
              <span className={styles.colFloor}>Floor</span>
              <span className={styles.colChange}>24h</span>
              <span className={styles.colOwners}>Owners</span>
              <span className={styles.colItems}>Items</span>
            </div>
            {topCollections.map((tc) => (
              <Link key={tc.collection.id} href={`/collection/${tc.collection.id}`} className={styles.row}>
                <span className={styles.colRank}>{tc.rank}</span>
                <span className={styles.collectionCell}>
                  <img src={tc.collection.image} alt="" className={styles.rowAvatar} />
                  <span className={styles.rowName}>{tc.collection.name}</span>
                  {tc.collection.verified && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accents_accent)" className={styles.verifiedIcon}>
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  )}
                </span>
                <span className={styles.colVolume}>{formatPrice(tc.totalVolume)}</span>
                <span className={styles.colFloor}>{formatPrice(tc.floorPrice)}</span>
                <span className={`${tc.volumeChange24h >= 0 ? styles.positive : styles.negative}`}>
                  {tc.volumeChange24h >= 0 ? '+' : ''}{tc.volumeChange24h.toFixed(1)}%
                </span>
                <span className={styles.colOwners}>{formatNumber(tc.owners)}</span>
                <span className={styles.colItems}>{formatNumber(tc.items)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
