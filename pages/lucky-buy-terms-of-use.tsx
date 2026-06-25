import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function LuckyBuyTermsPage() {
  return (
    <>
      <Head>
        <title>Lucky Buy Terms — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Lucky Buy Terms of Use</h1>
        <div className={styles.content}>
          <section>
            <h2>Lucky Buy Feature</h2>
            <p>Lucky Buy allows you to purchase NFTs at a discount with a chance to win rare items.</p>
          </section>
          <section>
            <h2>Terms</h2>
            <p>By using Lucky Buy, you agree to the specific terms and conditions outlined below.</p>
          </section>
        </div>
      </div>
    </>
  );
}
