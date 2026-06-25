import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/Stars.module.css';

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const DiamondIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 12l10 10 10-10L12 2z"/>
  </svg>
);

const MagicIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.5 2.5l-5 5"></path><path d="M11 5l-2.5-2.5"></path><path d="M2 2l11 11"></path><path d="M22 22l-7-7"></path>
    <path d="M19 14l-5 5"></path><path d="M14 19l2.5 2.5"></path>
  </svg>
);

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fbbf24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default function PurchaseStarsPage() {
  return (
    <>
      <Head>
        <title>Buy Telegram Stars — Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.root}>
        {/* Sub Nav */}
        <div className={styles.subTabs}>
          <Link href="/top-collections" className={styles.subTab}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg> Explore
          </Link>
          <Link href="/gifts-collection" className={styles.subTab}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="8" width="18" height="14" rx="2" ry="2"></rect><line x1="12" y1="8" x2="12" y2="22"></line><path d="M19 8c0-3-2-5-5-5s-5 2-5 5"></path></svg> Gifts
          </Link>
          <Link href="/top-stickers" className={styles.subTab}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> Stickers
          </Link>
          <Link href="/purchase-stars" className={`${styles.subTab} ${styles.subTabActive}`}>
            <StarIcon /> Stars
          </Link>
        </div>

        {/* Main Tabs */}
        <div className={styles.mainTabs}>
          <Link href="/purchase-stars" className={`${styles.mainTab} ${styles.mainTabActive}`}>
            Stars
          </Link>
          <Link href="#" className={styles.mainTab}>
            Premium
          </Link>
          <Link href="#" className={styles.mainTab}>
            Telegram Account
          </Link>
        </div>

        <div className={styles.content}>
          <div className={styles.featureCards}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><SendIcon /></div>
              Buy Stars for yourself or friends on Telegram
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><DiamondIcon /></div>
              Pay with GRAM coins
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}><MagicIcon /></div>
              No KYC, no hassle, no problems
            </div>
          </div>

          <div className={styles.formGroup}>
            <div className={styles.sectionTitle}>Choose recipient</div>
            <div className={styles.inputWrap}>
              <div className={styles.inputIcon}><SendIcon /></div>
              <input type="text" className={styles.input} placeholder="Enter Telegram username..." />
            </div>
          </div>

          <div className={styles.formGroup}>
            <div className={styles.sectionTitle}>Choose quantity of Telegram Stars</div>
            <div className={styles.inputWrap}>
              <div className={styles.inputIcon}><StarIcon /></div>
              <input type="number" className={styles.input} placeholder="Enter amount from 50 to 10,000,000" />
            </div>
            <div className={styles.starHint}>
              For every 50 stars you get 1 🔥
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
