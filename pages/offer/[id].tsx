import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { beginCell, Address, toNano } from '@ton/ton';
import { Offer } from '@/types';
import styles from '@/styles/OfferPage.module.css';

const TG_LOGO = (
  <svg width="100%" height="100%" viewBox="0 0 240 240" fill="none" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="tgGrad" x1="120" y1="0" x2="120" y2="240" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2AABEE"/>
        <stop offset="1" stopColor="#229ED9"/>
      </linearGradient>
    </defs>
    <circle cx="120" cy="120" r="120" fill="url(#tgGrad)"/>
    <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
    <path d="M112 144l27 19-9-45-18 26z" fill="#fff"/>
  </svg>
);

function OfferPage() {
  const router = useRouter();
  const { id } = router.query;
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    fetch(`/api/offers/${id}`).then(async res => {
      if (res.ok) {
        const data = await res.json();
        setOffer(data.offer);
      } else {
        setError('Offer not found');
      }
      setLoading(false);
    });
  }, [id]);

  async function handleAccept() {
    if (!walletAddress) {
      await tonConnectUI.openModal();
      return;
    }
    if (!offer || !id) return;
    setSending(true);
    setError('');
    try {
      if (!offer.nftContract) throw new Error('No NFT contract');
      const body = beginCell()
        .storeUint(0x5fcc3d14, 32)
        .storeUint(0, 64)
        .storeAddress(Address.parse(offer.buyerWallet))
        .storeAddress(Address.parse(walletAddress))
        .storeBit(false)
        .storeCoins(toNano('0.01'))
        .storeBit(false)
        .endCell();

      await tonConnectUI.sendTransaction({
        validUntil: Math.round(Date.now() / 1000) + 300,
        messages: [{
          address: Address.parse(offer.nftContract).toString(),
          amount: toNano('0.02').toString(),
          payload: body.toBoc().toString('base64'),
        }],
      });

      await fetch(`/api/offers/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete' }),
      });

      setOffer(prev => prev ? { ...prev, status: 'completed' } : null);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setSending(false);
    }
  }

  const nftName = offer?.nftName || '';
  const cleanName = nftName.replace('@', '');

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>Loading offer...</div>
      </div>
    );
  }

  if (error || !offer) {
    return (
      <div className={styles.page}>
        <div className={styles.errorState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--foreground_tertiary)" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p>{error || 'Offer not found'}</p>
          <button onClick={() => router.push('/')} className={styles.backHomeBtn}>Back to Home</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{nftName || 'Offer'} — Getgems</title>
      </Head>

      <div className={styles.page}>
        <div className={styles.grid}>
          {/* Left: Image */}
          <div className={styles.imageSection}>
            <div className={styles.imageWrap}>
              {TG_LOGO}
            </div>
            <div className={styles.ownerSection}>
              <div className={styles.ownerAvatar}>
                <svg width="24" height="24" viewBox="0 0 240 240" fill="none">
                  <circle cx="120" cy="120" r="120" fill="url(#tgGrad)"/>
                  <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
                  <path d="M112 144l27 19-9-45-18 26z" fill="#fff"/>
                </svg>
              </div>
              <div className={styles.ownerInfo}>
                <span className={styles.ownerLabel}>Seller</span>
                <span className={styles.ownerName}>@{cleanName}</span>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className={styles.infoSection}>
            <div className={styles.breadcrumb}>
              <span style={{ color: 'var(--foreground_tertiary)' }}>Home</span>
              <span style={{ color: 'var(--foreground_tertiary)' }}>/</span>
              <span style={{ color: 'var(--accents_accent)', fontWeight: 500 }}>Offers</span>
              <span style={{ color: 'var(--foreground_tertiary)' }}>/</span>
              <span style={{ color: 'var(--foreground_tertiary)' }}>{cleanName}</span>
            </div>

            <h1 className={styles.nftName}>{nftName}</h1>

            <div className={styles.collectionRow}>
              <div className={styles.collectionAvatar}>
                <svg width="16" height="16" viewBox="0 0 240 240" fill="none">
                  <circle cx="120" cy="120" r="120" fill="url(#tgGrad)"/>
                  <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
                  <path d="M112 144l27 19-9-45-18 26z" fill="#fff"/>
                </svg>
              </div>
              <span className={styles.collectionName}>Telegram Usernames</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accents_accent)">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>

            <span className={`${styles.statusBadge} ${offer.status === 'completed' ? styles.statusCompleted : styles.statusPending}`}>
              <span className={styles.statusDot} />
              {offer.status === 'completed' ? 'Completed' : 'Pending Offer'}
            </span>

            <div className={styles.priceCard}>
              <span className={styles.priceLabel}>Offer Price</span>
              <span className={styles.priceValue}>{offer.price} GRAM</span>
              <span className={styles.offerUsd}>~$0.04 USD</span>
              {offer.status === 'pending' && (
                <button
                  className={styles.acceptBtn}
                  onClick={handleAccept}
                  disabled={sending}
                >
                  {!walletAddress ? 'Connect Wallet' : sending ? 'Processing...' : 'Accept Offer'}
                </button>
              )}
            </div>

            {error && <div className={styles.errorMsg}>{error}</div>}

            <div className={styles.tabsOuter}>
              <div className={styles.tabs}>
                {['details', 'offers'].map(tab => (
                  <button
                    key={tab}
                    className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.tabPanel}>
              {activeTab === 'details' && (
                <div className={styles.details}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Status</span>
                    <span className={styles.detailValue} style={{ color: offer.status === 'completed' ? 'var(--dynamic_green)' : 'var(--dynamic_orange)' }}>
                      {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                    </span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Seller</span>
                    <span className={styles.detailValue}>@{cleanName}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Buyer Wallet</span>
                    <span className={styles.detailValue} style={{ fontFamily: 'monospace', fontSize: 13 }}>
                      {offer.buyerWallet.slice(0, 6)}...{offer.buyerWallet.slice(-4)}
                    </span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>NFT Contract</span>
                    <span className={styles.detailValue} style={{ fontFamily: 'monospace', fontSize: 13 }}>
                      {offer.nftContract?.slice(0, 6)}...{offer.nftContract?.slice(-4)}
                    </span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Created</span>
                    <span className={styles.detailValue}>{new Date(offer.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Blockchain</span>
                    <span className={styles.detailValue}>TON</span>
                  </div>
                </div>
              )}
              {activeTab === 'offers' && (
                <div className={styles.offerContent}>
                  <div className={styles.offerCard}>
                    <div className={styles.offerCardTop}>
                      <div className={styles.offerBuyerAvatar}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                      </div>
                      <div>
                        <div className={styles.offerPrice}>{offer.price} GRAM</div>
                        <div className={styles.offerUsdSmall}>~$0.04</div>
                      </div>
                    </div>
                    <div className={styles.offerMeta}>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Buyer</span>
                        <span className={styles.offerMetaValue}>{offer.buyerWallet.slice(0, 6)}...{offer.buyerWallet.slice(-4)}</span>
                      </div>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Type</span>
                        <span className={styles.offerMetaValue}>Private Offer</span>
                      </div>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Date</span>
                        <span className={styles.offerMetaValue}>{new Date(offer.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OfferPage;
