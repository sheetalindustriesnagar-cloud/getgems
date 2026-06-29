import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/SimplePage.module.css';

export default function TGPage() {
  return (
    <>
      <Head>
        <title>Telegram Integration — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Telegram Mini App</h1>
        <p>Open Getgems directly in Telegram via our Mini App.</p>
        <p style={{ marginTop: 16 }}>
          <a
            href="tg://resolve?domain=GetgemsNftzBot&appname=GetgemsNftbots"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 24px',
              background: '#3069ff',
              color: '#fff',
              borderRadius: 12,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.202-.82 1.23-.697.068-1.226-.46-1.902-.903-1.065-.698-1.667-1.133-2.703-1.815-1.196-.787-.42-1.22.26-1.926.178-.184 3.264-2.99 3.322-3.244.008-.035.015-.163-.06-.231-.076-.068-.188-.045-.27-.027-.116.028-1.96 1.245-5.535 3.658-.523.36-1.002.536-1.428.527-.47-.009-1.374-.266-2.046-.485-.825-.269-1.48-.412-1.424-.872.028-.24.36-.486.992-.737 3.888-1.694 6.483-2.81 7.787-3.35 3.708-1.526 4.479-1.79 4.982-1.8.11-.002.356.026.515.158.134.111.171.26.189.398.014.099.027.322.014.506z"/>
            </svg>
            Open in Telegram
          </a>
        </p>
        <p style={{ marginTop: 16, fontSize: 14, color: 'var(--foreground_secondary)' }}>
          If the app doesn&apos;t open automatically,{' '}
          <a href="https://t.me/GetgemsNftzBot/GetgemsNftbots" style={{ color: '#3069ff' }}>open via browser</a>
          {' '}instead.
        </p>
      </div>
    </>
  );
}
