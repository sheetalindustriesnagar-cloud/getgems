import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useTonAddress, useTonConnectUI } from '@tonconnect/ui-react';
import styles from '@/styles/CartPage.module.css';

export default function CartPage() {
  const address = useTonAddress();
  const [tonConnectUI] = useTonConnectUI();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // NOT CONNECTED
  if (!address) {
    return (
      <>
        <Head>
          <title>Cart — Getgems</title>
        </Head>
        <div className={styles.walletPrompt}>
          <img src="/wallet-icon.png" alt="Wallet" className={styles.walletImg} />
          <h2 className={styles.walletTitle}>Connect wallet<br/>to trade</h2>
          <button
            onClick={() => tonConnectUI.openModal().catch(() => {})}
            className={styles.connectBtn}
          >
            Connect Wallet
          </button>
        </div>
      </>
    );
  }

  // CONNECTED — empty cart
  return (
    <>
      <Head>
        <title>Cart — Getgems</title>
      </Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Cart</h1>
        <div className={styles.emptyState}>
          <img src="/ghost.png" alt="Empty cart" className={styles.ghostImg} />
          <p className={styles.emptyText}>There's nothing here yet</p>
        </div>
      </div>
    </>
  );
}
