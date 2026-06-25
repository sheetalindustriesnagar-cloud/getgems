import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/SimplePage.module.css';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found — Getgems</title>
      </Head>
      <div className={styles.page} style={{ textAlign: 'center', paddingTop: 80 }}>
        <h1 className={styles.title}>404</h1>
        <p style={{ marginBottom: 24, color: 'var(--foreground_secondary)' }}>
          Page not found. The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" style={{
          padding: '12px 24px',
          background: 'var(--accents_accent)',
          color: '#fff',
          borderRadius: 'var(--radius_buttons_medium)',
          fontWeight: 600,
          display: 'inline-block',
        }}>
          Go Home
        </Link>
      </div>
    </>
  );
}
