import Link from 'next/link';
import styles from './Footer.module.css';

const LINK_GROUPS = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Pearls', href: '/pearls' },
      { label: 'Brand', href: '/brand' },
      { label: 'For NFT Creators', href: '/creators' },
      { label: 'Terms', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
  {
    title: 'Contacts',
    links: [
      { label: 'Support Bot', href: 'https://t.me/GetgemsNftBot' },
      { label: 'support@getgems.io', href: 'mailto:support@getgems.io' },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.info}>
          <div className={styles.logoRow}>
            <svg width="32" height="32" viewBox="0 0 1024 1024" fill="#ffffff" style={{ flexShrink: 0 }}>
              <path d="M604.2 81.3C408.8 38.6 215.1 161.4 172.5 356.9c-42.6 195.5 80.2 389.2 275.6 431.8 195.5 42.6 389.2-80.2 431.8-275.6C922.6 317.5 799.7 123.9 604.2 81.3zm212.7 444.6c-31 142.1-171.7 232-313.8 201-142.1-31-232-171.7-201-313.8 31-142.1 171.7-232 313.8-201 142.1 31 232 171.7 201 313.8z"/>
              <path d="M495.6 429.2c-56 34.2-111.9 44-162.7 27.6l21.6 99.2c61 20 130.6 5.8 199.5-36.4 56.6-34.6 98.4-83.3 121.2-136.2l-92.4-42.6c-17.6 40-50.6 76.5-87.2 88.4zM545.9 238c-39.6-18.3-84.6-20-128.2-3.1l36.5 94.7c28-10.9 57.6-9.8 83.5 2.1l74.9-106.1c-22.3-3.6-45-1-66.7-12.4l.2 24.8z"/>
            </svg>
            <span className={styles.logoText}>getgems</span>
          </div>
          <p className={styles.description}>
            Welcome to the largest NFT marketplace based on The Open Network. Make yourself at home among other NFT enthusiasts.
          </p>
          <div className={styles.socials}>
            <a href="https://t.me/getgems" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Telegram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.202-.82 1.23-.697.068-1.226-.46-1.902-.903-1.065-.698-1.667-1.133-2.703-1.815-1.196-.787-.42-1.22.26-1.926.178-.184 3.264-2.99 3.322-3.244.008-.035.015-.163-.06-.231-.076-.068-.188-.045-.27-.027-.116.028-1.96 1.245-5.535 3.658-.523.36-1.002.536-1.428.527-.47-.009-1.374-.266-2.046-.485-.825-.269-1.48-.412-1.424-.872.028-.24.36-.486.992-.737 3.888-1.694 6.483-2.81 7.787-3.35 3.708-1.526 4.479-1.79 4.982-1.8.11-.002.356.026.515.158.134.111.171.26.189.398.014.099.027.322.014.506z" />
              </svg>
              <span>Channel</span>
            </a>
            <a href="https://x.com/getgemsdotio" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>Twitter</span>
            </a>
            <a href="https://github.com/getgems" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a href="https://dune.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Dune">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="white" strokeWidth="2" fill="none"/>
              </svg>
              <span>Dune</span>
            </a>
          </div>
        </div>

        <div className={styles.lists}>
          {LINK_GROUPS.map((group) => (
            <div key={group.title} className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>{group.title}</h4>
              {group.links.map((link) => (
                <Link key={link.label} href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.legal}>
        <div className={styles.legalInner}>
          <p>Based on <a href="https://ton.org" target="_blank" rel="noopener noreferrer">TON</a></p>
        </div>
      </div>
    </footer>
  );
}
