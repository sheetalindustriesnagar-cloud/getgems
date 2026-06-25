import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms of Service — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Terms of Service</h1>
        <div className={styles.content}>
          <section>
            <h2>Acceptance of Terms</h2>
            <p>By accessing and using Getgems, you agree to be bound by these Terms of Service.</p>
          </section>
          <section>
            <h2>Use of Service</h2>
            <p>You are responsible for your wallet and all activities conducted through it. You must comply with all applicable laws.</p>
          </section>
          <section>
            <h2>NFT Listings</h2>
            <p>Sellers are responsible for the accuracy of their listings. Getgems acts as a marketplace facilitator.</p>
          </section>
          <section>
            <h2>Fees</h2>
            <p>Marketplace fees are displayed at the time of listing. Fees may change with notice.</p>
          </section>
          <section>
            <h2>Limitation of Liability</h2>
            <p>Getgems is provided &quot;as is&quot; without warranties of any kind.</p>
          </section>
        </div>
      </div>
    </>
  );
}
