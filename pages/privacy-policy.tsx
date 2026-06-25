import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <div className={styles.content}>
          <section>
            <h2>Information We Collect</h2>
            <p>We collect information you provide directly, such as your wallet address and profile information.</p>
          </section>
          <section>
            <h2>How We Use Your Information</h2>
            <p>To provide and improve our NFT marketplace services, process transactions, and communicate with you.</p>
          </section>
          <section>
            <h2>Data Sharing</h2>
            <p>We do not sell your personal information. We may share data with service providers who assist in operating our platform.</p>
          </section>
          <section>
            <h2>Security</h2>
            <p>We implement reasonable security measures to protect your information.</p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>For privacy-related inquiries, contact privacy@getgems.io.</p>
          </section>
        </div>
      </div>
    </>
  );
}
