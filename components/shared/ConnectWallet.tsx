import { useState, useRef, useEffect } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { useRouter } from 'next/router';
import styles from './ConnectWallet.module.css';

export function ConnectWallet() {
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    const unsubscribe = tonConnectUI.onStatusChange(async (wallet) => {
      if (wallet && wallet.account.address) {
        // Save to database
        try {
          await fetch('/api/wallet/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address: wallet.account.address })
          });
          // Redirect
          router.push(`/user/${wallet.account.address}`);
        } catch (e) {
          console.error('Failed to save connection', e);
        }
      }
    });
    return () => unsubscribe();
  }, [tonConnectUI, router]);

  if (address) {
    return (
      <div className={styles.wrapper} ref={ref}>
        <button className={styles.profileAvatarBtn} onClick={() => setOpen(!open)}>
          <img src="https://s.getgems.io/nft/c/6594d21dfc6a38096e832d20/192/image.png" alt="Profile" className={styles.profileAvatar} />
        </button>
        {open && (
          <div className={styles.dropdown}>
            <button className={styles.dropdownItem} onClick={() => {
              tonConnectUI.disconnect();
              setOpen(false);
            }}>
              Disconnect
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      className={styles.connectBtn}
      onClick={() => tonConnectUI.openModal().catch(() => {})}
    >
      Connect Wallet
    </button>
  );
}
