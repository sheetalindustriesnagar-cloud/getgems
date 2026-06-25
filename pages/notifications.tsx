import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

const NOTIFICATIONS = [
  { id: 1, type: 'sale', message: 'Your NFT "Cosmic Voyager #001" was sold for 125 TON', time: '2h ago', unread: true },
  { id: 2, type: 'bid', message: 'New bid of 50 TON on your NFT "Neon Knight #007"', time: '5h ago', unread: true },
  { id: 3, type: 'purchase', message: 'You purchased "TON Punk #1337" for 85 TON', time: '1d ago', unread: false },
  { id: 4, type: 'like', message: 'Collector42 liked your NFT "Digital Dreamer #042"', time: '2d ago', unread: false },
  { id: 5, type: 'system', message: 'Your collection "My Art" has been verified', time: '3d ago', unread: false },
];

export default function NotificationsPage() {
  return (
    <>
      <Head>
        <title>Notifications — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Notifications</h1>
        <div className={styles.content}>
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
              padding: '16px 0',
              borderBottom: '1px solid var(--stroke_image_border)',
              opacity: n.unread ? 1 : 0.6,
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%',
                background: n.unread ? 'var(--accents_accent)' : 'transparent',
                marginTop: 6, flexShrink: 0,
              }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, lineHeight: 1.4 }}>{n.message}</p>
                <span style={{ fontSize: 12, color: 'var(--foreground_tertiary)' }}>{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
