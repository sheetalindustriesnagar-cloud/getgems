import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function ClaimPage() {
  return (
    <>
      <Head>
        <title>Claim Asset — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Claim Your Asset</h1>
        <p>Connect your wallet to claim this asset.</p>
      </div>
    </>
  );
}
