import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function TGPage() {
  return (
    <>
      <Head>
        <title>Telegram Integration — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Telegram Mini App</h1>
        <p>Open Getgems directly in Telegram via @GetgemsNftBot.</p>
      </div>
    </>
  );
}
