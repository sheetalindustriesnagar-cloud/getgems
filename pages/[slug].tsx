import Head from 'next/head';
import { useRouter } from 'next/router';
import styles from '@/styles/SimplePage.module.css';

export default function SlugPage() {
  const router = useRouter();
  const { slug } = router.query;

  return (
    <>
      <Head>
        <title>{`${slug || 'Getgems'} — Getgems`}</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>{slug}</h1>
        <p>This page is under construction.</p>
      </div>
    </>
  );
}
