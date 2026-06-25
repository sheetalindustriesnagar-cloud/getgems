import Head from 'next/head';
import { mockNFTs } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import styles from '@/styles/MyItems.module.css';

export default function TGMarketPage() {
  return (
    <>
      <Head>
        <title>Telegram Market — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Telegram Market</h1>
        <p style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>
          Discover NFTs available directly in Telegram.
        </p>
        <div className={styles.grid}>
          {mockNFTs.slice(0, 20).map((nft) => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </div>
    </>
  );
}
