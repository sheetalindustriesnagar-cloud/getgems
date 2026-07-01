import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import styles from './Footer.module.css';

export function Footer() {
  const router = useRouter();
  if (router.pathname === '/cart' || router.pathname.startsWith('/offer')) return null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* ── Logo + Brand ── */}
        <div className={styles.brand}>
          <div className={styles.logoRow}>
            <Image
              src="/logo.jpg"
              alt="getgems logo"
              width={36}
              height={36}
              className={styles.logoImg}
            />
            <span className={styles.logoText}>getgems</span>
          </div>
          <p className={styles.description}>
            Welcome to the largest NFT marketplace based on The Open Network. Make yourself at home among other NFT enthusiasts.
          </p>

          {/* Social pills */}
          <div className={styles.socials}>
            <a href="tg://resolve?domain=getgems" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.202-.82 1.23-.697.068-1.226-.46-1.902-.903-1.065-.698-1.667-1.133-2.703-1.815-1.196-.787-.42-1.22.26-1.926.178-.184 3.264-2.99 3.322-3.244.008-.035.015-.163-.06-.231-.076-.068-.188-.045-.27-.027-.116.028-1.96 1.245-5.535 3.658-.523.36-1.002.536-1.428.527-.47-.009-1.374-.266-2.046-.485-.825-.269-1.48-.412-1.424-.872.028-.24.36-.486.992-.737 3.888-1.694 6.483-2.81 7.787-3.35 3.708-1.526 4.479-1.79 4.982-1.8.11-.002.356.026.515.158.134.111.171.26.189.398.014.099.027.322.014.506z"/>
              </svg>
              Channel
            </a>
            <a href="https://x.com/getgemsdotio" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Twitter
            </a>
            <a href="https://github.com/getgems-io" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a href="https://dune.com/getgems" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="4" fill="#16161a"/>
              </svg>
              Dune
            </a>
          </div>
        </div>

        {/* ── Links ── */}
        <div className={styles.lists}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Marketplace</h4>
            <Link href="/pearls" className={styles.link}>Pearls</Link>
            <Link href="/brand" className={styles.link}>Brand</Link>
            <Link href="/creators" className={styles.link}>For NFT Creators</Link>
            <Link href="/terms" className={styles.link}>Terms</Link>
            <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Contacts</h4>
            <a href="tg://resolve?domain=GetgemsNftBot" target="_blank" rel="noopener noreferrer" className={styles.link}>Support Bot</a>
            <a href="mailto:support@getgems.io" className={styles.link}>support@getgems.io</a>
          </div>
        </div>
      </div>

      {/* ── Based on TON ── */}
      <div className={styles.legal}>
        <div className={styles.legalInner}>
          <span className={styles.basedOn}>
            Based on{' '}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline', verticalAlign: 'middle', margin: '0 2px' }}>
              <path d="M12 2L2 12l10 10 10-10L12 2z"/>
            </svg>
            {' '}TON
          </span>
        </div>
      </div>
    </footer>
  );
}
