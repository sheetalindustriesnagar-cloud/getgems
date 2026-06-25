import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function PearlsBotAuth() {
  return (
    <>
      <Head>
        <title>Pearls Bot Auth — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Pearls Authorization</h1>
        <p>Authenticate with the Pearls Telegram bot.</p>
      </div>
    </>
  );
}
