import Head from 'next/head';
import styles from '@/styles/Purchase.module.css';

export default function PurchaseTONPage() {
  return (
    <>
      <Head>
        <title>Buy TON — Getgems</title>
      </Head>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.badge}>💎</div>
          <h1 className={styles.title}>Buy TON</h1>
          <p className={styles.subtitle}>Purchase TON cryptocurrency securely</p>
        </div>
        <div className={styles.grid}>
          {[
            { ton: 10, price: 15.00 },
            { ton: 50, price: 73.50 },
            { ton: 100, price: 145.00, popular: true },
            { ton: 500, price: 710.00 },
            { ton: 1000, price: 1400.00 },
          ].map((p) => (
            <div key={p.ton} className={`${styles.card} ${p.popular ? styles.popular : ''}`}>
              {p.popular && <span className={styles.popularBadge}>Best Deal</span>}
              <span className={styles.stars}>{p.ton}</span>
              <span className={styles.starsLabel}>TON</span>
              <span className={styles.price}>${p.price.toFixed(2)}</span>
              <button className={styles.buyBtn}>Buy Now</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
