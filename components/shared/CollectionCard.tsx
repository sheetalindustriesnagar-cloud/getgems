import Link from 'next/link';
import type { Collection, TopCollection } from '@/types';
import { formatPrice } from '@/utils/formatters';
import styles from './CollectionCard.module.css';

interface CollectionCardProps {
  collection: Collection | TopCollection['collection'];
  floorPrice?: string;
  totalVolume?: string;
  volumeChange24h?: number;
}

export function CollectionCard({
  collection,
  floorPrice,
  totalVolume,
  volumeChange24h,
}: CollectionCardProps) {
  const name = 'name' in collection ? collection.name : '';
  const image = 'image' in collection ? collection.image : '';
  const verified = 'verified' in collection ? collection.verified : false;

  return (
    <Link
      href={`/collection/${collection.id}`}
      className={styles.card}
    >
      <div className={styles.body}>
        <div className={styles.avatarRow}>
          <img src={image} alt={name} className={styles.avatar} />
          {verified && (
            <span className={styles.verifiedBadge}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </span>
          )}
        </div>
        <span className={styles.name}>{name}</span>
        {(floorPrice || totalVolume) && (
          <div className={styles.stats}>
            {floorPrice && (
              <div className={styles.stat}>
                <span className={styles.statLabel}>Floor</span>
                <span className={styles.statValue}>{formatPrice(floorPrice)}</span>
              </div>
            )}
            {totalVolume && (
              <div className={styles.stat}>
                <span className={styles.statLabel}>Volume</span>
                <span className={styles.statValue}>{formatPrice(totalVolume)}</span>
              </div>
            )}
            {volumeChange24h !== undefined && (
              <div className={styles.stat}>
                <span className={styles.statLabel}>24h</span>
                <span className={`${styles.statValue} ${styles.statChange} ${volumeChange24h >= 0 ? styles.positive : styles.negative}`}>
                  {volumeChange24h >= 0 ? '+' : ''}{volumeChange24h.toFixed(1)}%
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
