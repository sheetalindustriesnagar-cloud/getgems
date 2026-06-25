import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function LaunchpadPage() {
  return (
    <>
      <Head>
        <title>Launchpad — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Launchpad</h1>
        <p>Discover new NFT drops and mint them directly.</p>
      </div>
    </>
  );
}
