import Head from 'next/head';
import { mockNFTs } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import styles from '@/styles/MyItems.module.css';

export default function NFTBundlesPage() {
  return (
    <>
      <Head>
        <title>NFT Bundles — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>NFT Bundles</h1>
        <p style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>
          Bundle multiple NFTs into a single package and sell them together.
        </p>
        <div className={styles.grid}>
          {mockNFTs.slice(0, 10).map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
