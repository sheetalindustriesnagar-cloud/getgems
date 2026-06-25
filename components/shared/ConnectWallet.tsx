import { useState, useRef, useEffect } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import styles from './ConnectWallet.module.css';

export function ConnectWallet() {
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (address) {
    return (
      <div className={styles.wrapper} ref={ref}>
        <button className={styles.connected} onClick={() => setOpen(!open)}>
          <span className={styles.dot} />
          {address.slice(0, 4)}...{address.slice(-4)}
        </button>
        {open && (
          <div className={styles.dropdown}>
            <button className={styles.dropdownItem} onClick={() => tonConnectUI.disconnect()}>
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
