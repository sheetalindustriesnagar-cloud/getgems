import Head from 'next/head';
import styles from '@/styles/MyItems.module.css';

const PEARLS = [
  { id: 'pearl-1', name: 'Pearl Collection #001', image: 'https://i.getgems.io/VEVCFNsJVR_QFBQPZmOEvEL6ULyJtQNlQMF0i8QRk6o/rs:fill:400:400:1/g:ce/czM6Ly9nZXRnZW1zLXMzL25mdC9lcWZfY3JvY3NkcmRnZnZnYnE3OG52Njd4YmdlaHhuMnQyYmt0Y2d6dGx0YXpucmZhdmc2bG5rLzFfYmU3ZDRiYzA0Yi5qcGc.jpg', price: '100' },
  { id: 'pearl-2', name: 'Pearl Collection #002', image: 'https://i.getgems.io/LGJQNQyy7tQ0hBP1Fcq1JOs3nfLLnWYCE5lRY0Lq3iI/rs:fill:400:400:1/g:ce/czM6Ly9nZXRnZW1zLXMzL25mdC9lcWZfY3JvY3NkcmRnZnZnYnE3OG52Njd4YmdlaHhuMnQyYmt0Y2d6dGx0YXpucmZhdmc2bG5rL3RuX0Rvd25sb2FkXzg4NjU1MjA3MDAucG5n.jpg', price: '200' },
];

export default function PearlsPage() {
  return (
    <>
      <Head>
        <title>Pearls — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Pearls by Getgems</h1>
        <p style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>
          Exclusive pearl NFTs — unique digital collectibles.
        </p>
        <div className={styles.grid}>
          {PEARLS.map((pearl) => (
            <div key={pearl.id} style={{
              background: 'var(--background_content)',
              border: '1px solid var(--stroke_separator)',
              borderRadius: 'var(--radius_cards_small)',
              overflow: 'hidden',
            }}>
              <img src={pearl.image} alt={pearl.name} style={{ width: '100%', aspectRatio: 1, objectFit: 'cover' }} />
              <div style={{ padding: 12 }}>
                <strong>{pearl.name}</strong>
                <div style={{ color: 'var(--accents_accent)', fontWeight: 700, marginTop: 4 }}>
                  {pearl.price} PEARL
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
