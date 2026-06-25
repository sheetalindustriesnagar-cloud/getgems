import Head from 'next/head';
import { mockUsers } from '@/data/mock';
import Link from 'next/link';
import { formatNumber } from '@/utils/formatters';
import styles from '@/styles/Creators.module.css';

export default function CreatorsPage() {
  return (
    <>
      <Head>
        <title>Creators — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Top Creators</h1>
        <div className={styles.grid}>
          {mockUsers.map((user) => (
            <Link key={user.id} href={`/user/${user.id}`} className={styles.card}>
              <div className={styles.avatarWrap}>
                <img src={user.avatar} alt={user.name} className={styles.avatar} />
                {user.verified && (
                  <span className={styles.verifiedBadge}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </span>
                )}
              </div>
              <span className={styles.name}>{user.name}</span>
              <div className={styles.stats}>
                <span className={styles.stat}>{formatNumber(user.totalNFTs)} NFTs</span>
                <span className={styles.stat}>{formatNumber(user.totalCollections)} Collections</span>
              </div>
              {user.totalVolume && (
                <span className={styles.volume}>{user.totalVolume} TON Volume</span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
