import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState } from 'react';
import { useTonAddress } from '@tonconnect/ui-react';
import { mockNFTs } from '@/data/mock';
import { formatPrice, formatUsd, timeAgo, truncateAddress } from '@/utils/formatters';
import { SendNFTModal } from '@/components/shared/SendNFTModal';
import styles from '@/styles/NFTDetail.module.css';

export default function NFTDetailPage() {
  const router = useRouter();
  const { nft: id } = router.query;
  const nft = mockNFTs.find((n) => n.id === id);
  const walletAddress = useTonAddress();
  const [sendOpen, setSendOpen] = useState(false);

  if (!nft) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400, color: 'var(--foreground_secondary)' }}>
        Loading NFT...
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{`${nft.name} — Getgems`}</title>
        <meta name="description" content={nft.description} />
      </Head>

      <div className={styles.page}>
        <div className={styles.imageSection}>
          <div className={styles.imageWrap}>
            <img src={nft.image} alt={nft.name} className={styles.image} />
          </div>
        </div>

        <div className={styles.infoSection}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={`/collection/${nft.collection.id}`}>{nft.collection.name}</Link>
            <span>/</span>
            <span>{nft.name}</span>
          </div>

          <h1 className={styles.nftName}>{nft.name}</h1>

          <div className={styles.collectionRow}>
            <img src={nft.collection.image} alt="" className={styles.collectionAvatar} />
            <Link href={`/collection/${nft.collection.id}`} className={styles.collectionName}>
              {nft.collection.name}
            </Link>
            {nft.collection.verified && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accents_accent)">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            )}
          </div>

          {nft.isOnSale && nft.price && (
            <div className={styles.priceCard}>
              <span className={styles.priceLabel}>Current Price</span>
              <span className={styles.priceValue}>{formatPrice(nft.price)}</span>
              <span className={styles.priceUsd}>{formatUsd(parseFloat(nft.price) * 1.5)}</span>
              <button className={styles.buyBtn}>Buy Now</button>
            </div>
          )}

          {walletAddress && (
            <button className={styles.sendBtn} onClick={() => setSendOpen(true)}>
              Send NFT
            </button>
          )}

          {nft.isAuction && (
            <div className={styles.auctionInfo}>
              <span className={styles.auctionLabel}>Auction ends in</span>
              <span className={styles.auctionTimer}>2d 14h 32m</span>
              {nft.price && (
                <span>Current bid: {formatPrice(nft.price)}</span>
              )}
            </div>
          )}

          <div className={styles.ownerSection}>
            <img
              src={nft.owner.avatar || `https://i.getgems.io/avatar1.jpg`}
              alt=""
              className={styles.ownerAvatar}
            />
            <div className={styles.ownerInfo}>
              <span className={styles.ownerLabel}>Owned by</span>
              <Link href={`/user/${nft.owner.id}`} className={styles.ownerName}>
                {nft.owner.name || truncateAddress(nft.owner.id)}
              </Link>
            </div>
          </div>

          {nft.attributes && nft.attributes.length > 0 && (
            <div className={styles.attributes}>
              <h3 className={styles.attributesTitle}>Properties</h3>
              <div className={styles.attributesGrid}>
                {nft.attributes.map((attr, i) => (
                  <div key={i} className={styles.attributeCard}>
                    <span className={styles.attributeType}>{attr.traitType}</span>
                    <span className={styles.attributeValue}>{attr.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.details}>
            <h3 className={styles.attributesTitle}>Details</h3>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Mint Address</span>
              <span className={styles.detailValue}>{truncateAddress(nft.id)}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Created</span>
              <span className={styles.detailValue}>{timeAgo(nft.createdAt)}</span>
            </div>
            <div className={styles.detailRow}>
              <span className={styles.detailLabel}>Blockchain</span>
              <span className={styles.detailValue}>TON</span>
            </div>
          </div>

          <SendNFTModal
            nftName={nft.name}
            nftImage={nft.image}
            contractAddress={nft.contractAddress}
            open={sendOpen}
            onClose={() => setSendOpen(false)}
          />
        </div>
      </div>
    </>
  );
}
