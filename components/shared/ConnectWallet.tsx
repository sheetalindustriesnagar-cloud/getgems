import { useState, useRef, useEffect } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { useRouter } from 'next/router';
import styles from './ConnectWallet.module.css';

function avatarSvg(address: string): string {
  const hash = address.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
  const r = ((hash >> 16) & 0xff).toString(16).padStart(2, '0');
  const g = ((hash >> 8) & 0xff).toString(16).padStart(2, '0');
  const b = (hash & 0xff).toString(16).padStart(2, '0');
  const bg = `#${r}${g}${b}`;
  const cells: string[] = [];
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const bit = (hash >> (y * 4 + x)) & 1;
      if (bit) {
        const cr = ((hash >> (x + 8)) & 0xff).toString(16).padStart(2, '0');
        const cg = ((hash >> (y + 8)) & 0xff).toString(16).padStart(2, '0');
        const cb = ((hash >> (x + y + 4)) & 0xff).toString(16).padStart(2, '0');
        cells.push(`<rect x="${x*8}" y="${y*8}" width="8" height="8" fill="#${cr}${cg}${cb}" />`);
      }
    }
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" fill="${bg}" rx="16"/>${cells.join('')}</svg>`)}`;
}

export function ConnectWallet() {
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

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
        try {
          await fetch('/api/wallet/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address: wallet.account.address })
          });
        } catch (e) {
          console.error('Failed to save connection', e);
        }
      }
    });
    return () => unsubscribe();
  }, [tonConnectUI]);

  // Before hydration — render a stable placeholder that looks like connect button
  if (!mounted) {
    return <button className={styles.connectBtn} aria-label="Connect Wallet">Connect Wallet</button>;
  }

  // Connected — show avatar icon button
  if (address) {
    return (
      <div className={styles.wrapper} ref={ref}>
        <button className={styles.connected} onClick={() => setOpen(!open)} aria-label="Profile">
          <img src={avatarSvg(address)} alt="profile" className={styles.avatar} />
        </button>
        {open && (
          <div className={styles.dropdown}>
            <button className={styles.dropdownItem} onClick={() => {
              router.push(`/user/${address}`);
              setOpen(false);
            }}>
              My Profile
            </button>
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

  // Disconnected — show Connect Wallet button
  return (
    <button
      className={styles.connectBtn}
      onClick={() => tonConnectUI.openModal().catch(() => {})}
      aria-label="Connect Wallet"
    >
      Connect Wallet
    </button>
  );
}
