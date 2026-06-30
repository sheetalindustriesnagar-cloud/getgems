import Head from 'next/head';
import Link from 'next/link';
import { stickerPacks } from '@/data/gifts';
import styles from '@/styles/MyItems.module.css';

export default function TopStickersPage() {
  return (
    <>
      <Head><title>Top Stickers — Getgems</title></Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Top Sticker Packs</h1>
        <div className={styles.grid}>
          {stickerPacks.map(pack => (
            <Link key={pack.id} href={`/nft/${pack.id}`} style={{
              display: 'flex', flexDirection: 'column',
              background: 'var(--background_tint_card)',
              borderRadius: 'var(--radius_cards_small, 16px)',
              overflow: 'hidden',
              textDecoration: 'none',
              transition: 'transform 0.15s',
            }}>
              <div style={{
                aspectRatio: '1', overflow: 'hidden', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                background: pack.gradient,
                padding: 24,
              }}>
                <img src={pack.image} alt={pack.name} style={{
                  width: '100%', height: '100%', objectFit: 'contain',
                }} loading="lazy" />
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground_primary)' }}>{pack.name}</div>
                <div style={{ fontSize: 13, color: 'var(--foreground_tertiary)', marginTop: 2 }}>{pack.count} items</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
