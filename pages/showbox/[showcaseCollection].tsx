import Head from 'next/head';
import styles from '@/styles/MyItems.module.css';
import { mockNFTs } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';

export default function ShowboxCollectionPage() {
  return (
    <>
      <Head>
        <title>Showbox — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Showbox</h1>
        <p style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>
          Curated showcase collections.
        </p>
        <div className={styles.grid}>
          {mockNFTs.slice(0, 12).map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
