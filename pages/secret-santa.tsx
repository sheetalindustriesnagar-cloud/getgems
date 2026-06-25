import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function SecretSantaPage() {
  return (
    <>
      <Head>
        <title>Secret Santa — Getgems</title>
      </Head>
      <div className={styles.page}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 64 }}>🎅</span>
        </div>
        <h1 className={styles.title}>Secret Santa</h1>
        <p>Join the Getgems Secret Santa event. Gift NFTs anonymously to fellow collectors!</p>
      </div>
    </>
  );
}
