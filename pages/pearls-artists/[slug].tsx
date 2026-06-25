import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function PearlsArtistPage() {
  return (
    <>
      <Head>
        <title>Pearl Artist — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Pearl Artist</h1>
        <p>Featured artists in the Pearls ecosystem.</p>
      </div>
    </>
  );
}
