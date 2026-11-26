import { useState, useRef, useEffect } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from './ConnectWallet.module.css';

// SVG Identicon generator for user avatar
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
        cells.push(`<rect x="${x * 8}" y="${y * 8}" width="8" height="8" fill="#${cr}${cg}${cb}" />`);
      }
    }
  }
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><rect width="32" height="32" fill="${bg}" rx="16"/>${cells.join('')}</svg>`)}`;
}

function formatAddress(addr: string): string {
  if (!addr) return '';
  if (addr.length <= 10) return addr;
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

interface ConnectWalletProps {
  externalOpen?: boolean;
  onToggleOpen?: (open: boolean) => void;
}

export function ConnectWallet({ externalOpen, onToggleOpen }: ConnectWalletProps) {
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const [internalOpen, setInternalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tonBalance, setTonBalance] = useState<number>(0);
  const [tonRate, setTonRate] = useState<number>(0.96);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const isMenuOpen = externalOpen !== undefined ? externalOpen : internalOpen;
  const setIsMenuOpen = (val: boolean) => {
    setInternalOpen(val);
    if (onToggleOpen) onToggleOpen(val);
  };

  useEffect(() => {
    setMounted(true);
    try {
      setIsDarkMode(document.body.dataset.colorScheme === 'dark');
    } catch {}
  }, []);

  // Sync wallet address with server
  useEffect(() => {
    const unsubscribe = tonConnectUI.onStatusChange(async (wallet) => {
      if (wallet && wallet.account.address) {
        try {
          await fetch('/api/wallet/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address: wallet.account.address }),
          });
        } catch (e) {
          console.error('Failed to save connection', e);
        }
      }
    });
    return () => unsubscribe();
  }, [tonConnectUI]);

  // Fetch live TON balance when connected
  useEffect(() => {
    if (!address) return;
    let cancelled = false;

    const fetchBalance = async () => {
      try {
        const res = await fetch(`/api/wallet/balance?address=${encodeURIComponent(address)}`);
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (typeof data.balance === 'number') {
            setTonBalance(data.balance);
          }
        }
      } catch {
        // Fallback or ignore
      }
    };

    fetchBalance();
    const interval = setInterval(fetchBalance, 15000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [address]);

  // Fetch live TON exchange rate
  useEffect(() => {
    let cancelled = false;
    const fetchRate = async () => {
      try {
        const res = await fetch('/api/prices');
        if (res.ok && !cancelled) {
          const data = await res.json();
          if (typeof data.TON === 'number' && data.TON > 0) {
            setTonRate(data.TON);
          }
        }
      } catch {}
    };
    fetchRate();
    const interval = setInterval(fetchRate, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // Close popup when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [router.asPath]);

  const copyAddress = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    try {
      if (nextDark) {
        document.body.dataset.colorScheme = 'dark';
        localStorage.setItem('theme', 'dark');
      } else {
        document.body.dataset.colorScheme = 'light';
        localStorage.setItem('theme', 'light');
      }
    } catch {}
  };

  // SSR / Hydration placeholder
  if (!mounted) {
    return <button className={styles.connectBtn} aria-label="Connect Wallet">Connect Wallet</button>;
  }

  // CONNECTED STATE: Cart button + User Avatar button + Authentic Profile Menu Popover
  if (address) {
    const usdVal = (tonBalance * tonRate).toFixed(2);

    return (
      <div className={styles.wrapper} ref={popoverRef}>
        <div className={styles.connectedCluster}>
          {/* Authentic Getgems Cart Button */}
          <Link href="/cart" className={styles.iconBtn} aria-label="Cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M3.5 3.25a.75.75 0 0 0 0 1.5h1.12l.416 1.923a.9.9 0 0 0-.042.514l1.534 7.245a2.9 2.9 0 0 0 3.126 2.286l6.817-.683a2.9 2.9 0 0 0 2.524-2.181l1.348-5.393A1.9 1.9 0 0 0 18.5 6.1H6.446l-.489-2.259a.75.75 0 0 0-.733-.591zm4.79 10.81-.881.186zL6.985 7.9H18.5a.1.1 0 0 1 .097.125l-1.348 5.391a1.1 1.1 0 0 1-.957.829l-6.816.681a1.1 1.1 0 0 1-1.186-.866m1.67 5.575a1.265 1.265 0 1 1-2.53 0 1.265 1.265 0 0 1 2.53 0m7.15 1.265a1.265 1.265 0 1 0 0-2.53 1.265 1.265 0 0 0 0 2.53"
                clipRule="evenodd"
              />
            </svg>
          </Link>

          {/* Authentic Getgems Profile Avatar Button */}
          <button
            className={`${styles.avatarBtn} ${isMenuOpen ? styles.avatarBtnActive : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Profile Menu"
            aria-expanded={isMenuOpen}
          >
            <img
              src={avatarSvg(address)}
              alt="Profile"
              className={styles.avatarImg}
            />
          </button>
        </div>

        {/* Authentic Getgems Profile Menu Popover (PanelHeaderPopup) */}
        {isMenuOpen && (
          <div className={styles.profilePopup} role="dialog" aria-label="User Profile Menu">
            {/* 1. Profile User Card (ProfileMenuUser) */}
            <div className={styles.userCard}>
              <img
                src={avatarSvg(address)}
                alt="Profile"
                className={styles.userAvatar}
              />
              <div className={styles.userInfo}>
                <div className={styles.userNameRow}>
                  <span className={styles.userName}>{formatAddress(address)}</span>
                  <span className={styles.verifiedDot} title="TON Wallet" />
                </div>
                <button
                  type="button"
                  className={styles.copyAddressBtn}
                  onClick={copyAddress}
                  aria-label="Copy Address"
                >
                  {copied ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span style={{ color: '#22c55e' }}>Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
              <Link
                href={`/user/${address}`}
                className={styles.viewProfileBtn}
                onClick={() => setIsMenuOpen(false)}
              >
                Profile
              </Link>
            </div>

            {/* 2. Live TON Balance Card (ProfileMenuBalance) */}
            <div className={styles.balanceCard}>
              <div className={styles.balanceHeader}>
                <span>Balance</span>
                <Link
                  href="/swap"
                  className={styles.buyTonTag}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Buy TON
                </Link>
              </div>
              <div className={styles.balanceValue}>
                <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                  <path fill="#0098EA" d="M10.6436 1.81348C11.3477 1.81348 11.7002 1.81355 12.0186 1.91211C12.3004 1.99927 12.5624 2.14203 12.7881 2.33203C13.043 2.54658 13.2336 2.84324 13.6143 3.43555L15.2949 6.0498C15.5464 6.44102 15.6718 6.63689 15.7061 6.84277C15.7362 7.02438 15.7165 7.21078 15.6484 7.38184C15.5713 7.57573 15.407 7.74043 15.0781 8.06934L8.83203 14.3145C8.54099 14.6056 8.39543 14.7512 8.22754 14.8057C8.0797 14.8537 7.9203 14.8537 7.77246 14.8057C7.60461 14.751 7.4591 14.6054 7.16797 14.3145L0.922852 8.06934C0.593733 7.74038 0.428683 7.57576 0.351562 7.38184C0.283559 7.21078 0.263855 7.02437 0.293945 6.84277C0.328178 6.63706 0.453662 6.441 0.705078 6.0498L2.38574 3.43457C2.76635 2.84256 2.95706 2.54656 3.21191 2.33203C3.43761 2.14206 3.69961 1.99927 3.98145 1.91211C4.30001 1.81355 4.65229 1.81348 5.35645 1.81348H10.6436Z"/>
                </svg>
                <span>{tonBalance.toFixed(2)} TON</span>
              </div>
              <div className={styles.balanceFiat}>
                ≈ ${usdVal} USD
              </div>
            </div>

            {/* 3. Navigation Links List */}
            <div className={styles.menuList}>
              <Link
                href={`/user/${address}?tab=collected`}
                className={styles.menuItem}
                onClick={() => setIsMenuOpen(false)}
              >
                <div className={styles.menuItemLeft}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <span>Collected NFTs</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>

              <Link
                href="/swap"
                className={styles.menuItem}
                onClick={() => setIsMenuOpen(false)}
              >
                <div className={styles.menuItemLeft}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="17 1 21 5 17 9" />
                    <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                    <polyline points="7 23 3 19 7 15" />
                    <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                  </svg>
                  <span>Swap Crypto</span>
                  <span className={styles.newBadge}>NEW</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>

              <Link
                href="/market?tab=deals"
                className={styles.menuItem}
                onClick={() => setIsMenuOpen(false)}
              >
                <div className={styles.menuItemLeft}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  <span>Deals</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>

              <Link
                href="/cart"
                className={styles.menuItem}
                onClick={() => setIsMenuOpen(false)}
              >
                <div className={styles.menuItemLeft}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                  </svg>
                  <span>Cart</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </Link>
            </div>

            <div className={styles.divider} />

            {/* 4. Theme Toggle Row */}
            <div className={styles.themeRow}>
              <div className={styles.themeInfo}>
                <span className={styles.themeLabel}>Dark Theme</span>
                <span className={styles.themeSubhead}>{isDarkMode ? 'Dark mode enabled' : 'Light mode'}</span>
              </div>
              <button
                type="button"
                className={`${styles.toggleSwitch} ${isDarkMode ? styles.toggleSwitchActive : ''}`}
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
              >
                <span className={styles.toggleKnob} />
              </button>
            </div>

            <div className={styles.divider} />

            {/* 5. Disconnect Button */}
            <button
              type="button"
              className={styles.disconnectBtn}
              onClick={() => {
                tonConnectUI.disconnect();
                setIsMenuOpen(false);
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Disconnect Wallet</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // DISCONNECTED STATE: Authentic Getgems "Connect Wallet" button (curved rectangle, darker blue)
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
