import Head from 'next/head';
import styles from '@/styles/SimplePage.module.css';

export default function SettingsPage() {
  return (
    <>
      <Head>
        <title>Settings — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Settings</h1>
        <div className={styles.content}>
          <section>
            <h2>Profile</h2>
            <p>Username, bio, and avatar settings are managed through your connected wallet.</p>
          </section>
          <section>
            <h2>Notifications</h2>
            <p>Manage your notification preferences for sales, purchases, and marketplace updates.</p>
          </section>
          <section>
            <h2>Language</h2>
            <p>English (default) · Russian</p>
          </section>
          <section>
            <h2>Theme</h2>
            <p>Use the toggle in the header to switch between light and dark mode.</p>
          </section>
        </div>
      </div>
    </>
  );
}
