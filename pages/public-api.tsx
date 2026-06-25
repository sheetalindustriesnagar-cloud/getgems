import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function PublicAPIPage() {
  return (
    <>
      <Head>
        <title>Public API — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Public API</h1>
        <p>Getgems provides a public API for developers to interact with the marketplace programmatically.</p>
        <div style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>GraphQL Endpoint</h2>
          <code style={{
            display: 'block',
            padding: 16,
            background: 'var(--background_tint_card)',
            borderRadius: 'var(--radius_buttons_medium)',
            fontFamily: 'monospace',
            fontSize: 14,
          }}>
            https://getgems.io/graphql/
          </code>
        </div>
      </div>
    </>
  );
}
