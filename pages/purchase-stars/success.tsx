import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function PurchaseSuccess() {
  return (
    <>
      <Head>
        <title>Purchase Successful — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Purchase Successful!</h1>
        <p>Your purchase has been completed successfully.</p>
      </div>
    </>
  );
}
