import Link from 'next/link';
import type { NFT } from '@/types';
import { formatPrice } from '@/utils/formatters';
import styles from './NFTCard.module.css';

interface NFTCardProps {
  nft: NFT;
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <Link href={`/nft/${nft.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={nft.image} alt={nft.name} className={styles.image} loading="lazy" />
        {nft.isAuction && (
          <span className={`${styles.badge} ${styles.badgeAuction}`}>Auction</span>
        )}
        {nft.isOnSale && !nft.isAuction && (
          <span className={`${styles.badge} ${styles.badgeSale}`}>Sale</span>
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.collectionRow}>
          <img src={nft.collection.image} alt="" className={styles.collectionAvatar} />
          <span className={styles.collectionName}>{nft.collection.name}</span>
        </div>
        <span className={styles.nftName}>{nft.name}</span>
        {nft.price && (
          <div className={styles.priceRow}>
            <span className={styles.priceLabel}>Price</span>
            <span className={styles.price}>{formatPrice(nft.price)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
