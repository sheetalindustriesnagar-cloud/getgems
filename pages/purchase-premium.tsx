import Head from 'next/head';
import styles from '@/styles/Purchase.module.css';

export default function PurchasePremiumPage() {
  return (
    <>
      <Head>
        <title>Telegram Premium — Getgems</title>
      </Head>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.badge}>👑</div>
          <h1 className={styles.title}>Telegram Premium</h1>
          <p className={styles.subtitle}>Unlock exclusive Telegram features</p>
        </div>
        <div className={styles.grid}>
          {[
            { months: 1, price: 4.99 },
            { months: 3, price: 13.50, popular: true },
            { months: 6, price: 25.00 },
            { months: 12, price: 45.00 },
          ].map((p) => (
            <div key={p.months} className={`${styles.card} ${p.popular ? styles.popular : ''}`}>
              {p.popular && <span className={styles.popularBadge}>Best Deal</span>}
              <span className={styles.stars}>{p.months}</span>
              <span className={styles.starsLabel}>Month{p.months > 1 ? 's' : ''}</span>
              <span className={styles.price}>${p.price.toFixed(2)}</span>
              <button className={styles.buyBtn}>Subscribe</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
