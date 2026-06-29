import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/Stars.module.css';

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const TonIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 56 56" fill="none" style={{ verticalAlign: 'middle' }}>
    <circle cx="28" cy="28" r="28" fill="#0098EA"/>
    <path d="M37.6 15.6H18.4c-3.5 0-5.7 3.8-4 6.9l11.8 20.5c.8 1.3 2.7 1.3 3.5 0l11.8-20.5c1.7-3.1-.5-6.9-4-6.9zM26.3 36.8l-2.6-5-6.2-11.1c-.4-.7.1-1.6 1-1.6h7.8v17.7zM38.5 20.7l-6.2 11.1-2.6 5V19.1h7.8c.9 0 1.4.9 1 1.6z" fill="#fff"/>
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
              <div className={styles.featureIcon}><TonIcon /></div>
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
