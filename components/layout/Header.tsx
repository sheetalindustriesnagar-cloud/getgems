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
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l8 8-8 8-8-8 8-8zM12 5l-5 5 5 5 5-5-5-5z" />
            </svg>
            <span className={styles.logoText}>getgems</span>
          </Link>

          <nav className={`${styles.nav} ${mobileMenu ? styles.navOpen : ''}`}>
            {[
              { label: 'Explore', href: '/top-collections' },
              { label: 'Gifts', href: '/gifts-collection' },
              { label: 'Stickers', href: '/top-stickers' },
              { label: 'Buy Stars', href: '/purchase-stars' },
              { label: 'Bundles', href: '/nftbundles' },
              { label: 'Offer', href: '/offer/create' },
            ].map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                onClick={() => setMobileMenu(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.right}>
          <ConnectWallet />

          <button
            className={styles.burger}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
