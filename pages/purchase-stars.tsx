import Head from 'next/head';
import styles from '@/styles/Purchase.module.css';

const PRODUCTS = [
  { id: 1, stars: 50, price: 1.09, popular: false },
  { id: 2, stars: 100, price: 2.09, popular: false },
  { id: 3, stars: 250, price: 5.09, popular: false },
  { id: 4, stars: 500, price: 9.99, popular: true },
  { id: 5, stars: 1000, price: 19.49, popular: false },
  { id: 6, stars: 2500, price: 47.99, popular: false },
];

export default function PurchaseStarsPage() {
  return (
    <>
      <Head>
        <title>Buy Telegram Stars — Getgems</title>
      </Head>
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={styles.badge}>⭐</div>
          <h1 className={styles.title}>Telegram Stars</h1>
          <p className={styles.subtitle}>Get Stars 30% cheaper than inside Telegram</p>
        </div>
        <div className={styles.grid}>
          {PRODUCTS.map((p) => (
            <div key={p.id} className={`${styles.card} ${p.popular ? styles.popular : ''}`}>
              {p.popular && <span className={styles.popularBadge}>Best Deal</span>}
              <span className={styles.stars}>{p.stars.toLocaleString()}</span>
              <span className={styles.starsLabel}>Stars</span>
              <span className={styles.price}>${p.price.toFixed(2)}</span>
              <button className={styles.buyBtn}>Buy Now</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
