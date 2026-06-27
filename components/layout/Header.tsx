import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ConnectWallet } from '@/components/shared/ConnectWallet';
import styles from './Header.module.css';

export function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link href="/" className={styles.logo}>
            <svg width="36" height="36" viewBox="0 0 1024 1024" fill="#ffffff" style={{ flexShrink: 0 }}>
              <path d="M604.2 81.3C408.8 38.6 215.1 161.4 172.5 356.9c-42.6 195.5 80.2 389.2 275.6 431.8 195.5 42.6 389.2-80.2 431.8-275.6C922.6 317.5 799.7 123.9 604.2 81.3zm212.7 444.6c-31 142.1-171.7 232-313.8 201-142.1-31-232-171.7-201-313.8 31-142.1 171.7-232 313.8-201 142.1 31 232 171.7 201 313.8z"/>
              <path d="M495.6 429.2c-56 34.2-111.9 44-162.7 27.6l21.6 99.2c61 20 130.6 5.8 199.5-36.4 56.6-34.6 98.4-83.3 121.2-136.2l-92.4-42.6c-17.6 40-50.6 76.5-87.2 88.4zM545.9 238c-39.6-18.3-84.6-20-128.2-3.1l36.5 94.7c28-10.9 57.6-9.8 83.5 2.1l74.9-106.1c-22.3-3.6-45-1-66.7-12.4l.2 24.8z"/>
            </svg>
          </Link>
        </div>

        <div className={styles.right}>
          <button className={styles.iconBtn} aria-label="Search">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>
            </svg>
          </button>
          <button className={styles.iconBtn} aria-label="Notifications">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </button>
          <button className={styles.iconBtn} aria-label="Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
          
          <ConnectWallet />

          <button
            className={styles.burger}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="9" x2="20" y2="9" />
              <line x1="4" y1="15" x2="20" y2="15" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.subnavWrapper}>
        <nav className={styles.subnav}>
          <Link href="/" className={`${styles.subnavLink} ${styles.subnavLinkActive}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Explore
          </Link>
          <Link href="/gifts-collection" className={styles.subnavLink}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
            Gifts
          </Link>
          <Link href="/top-stickers" className={styles.subnavLink}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
            </svg>
            Stickers
          </Link>
          <Link href="/purchase-stars" className={styles.subnavStar}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            Buy Stars
          </Link>
        </nav>
      </div>
    </header>
  );
}
