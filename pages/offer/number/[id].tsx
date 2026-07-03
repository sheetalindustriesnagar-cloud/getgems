import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { Nunito } from 'next/font/google';
import { beginCell, Address, toNano } from '@ton/ton';
import { Offer } from '@/types';
import { Header } from '@/components/layout/Header';
import { BottomNav } from '@/components/layout/BottomNav';
import styles from '@/styles/OfferPage.module.css';
import type { NextPageWithLayout } from '../../_app';

/* ─── Telegram logo (exact proportions from screenshot) ──────────────── */
const TgLogo = () => (
  <svg width="100%" height="100%" viewBox="0 0 240 240" fill="none" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="tgG" x1="120" y1="0" x2="120" y2="240" gradientUnits="userSpaceOnUse">
        <stop stopColor="#2AABEE"/><stop offset="1" stopColor="#229ED9"/>
      </linearGradient>
    </defs>
    <circle cx="120" cy="120" r="120" fill="url(#tgG)"/>
    <path d="M54 118l46 16 66-43-51 47 3 29 17-21 34 25 21-82-136 53z" fill="#fff"/>
  </svg>
);

const nunito = Nunito({ subsets: ['latin'], weight: ['700'] });

/* ─── Icons ─────────────────────────────────────────────────────────────── */
const BackArrow = () => (
  <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
    <path d="M7 1L1 7l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const HeartIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const BellIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const ShareIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);
const DotsV = () => (
  <svg width="4" height="16" viewBox="0 0 4 20" fill="currentColor">
    <circle cx="2" cy="2" r="2" /><circle cx="2" cy="10" r="2" /><circle cx="2" cy="18" r="2" />
  </svg>
);
const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const ChevronRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const VerifiedIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#0098EA">
    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const PutOnSaleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);
const TransferIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="8 17 12 21 16 17" /><line x1="12" y1="3" x2="12" y2="21" />
  </svg>
);
const ChangeBgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 1 0 0 14.14" />
  </svg>
);
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const TABS = ['Details', 'Offers', 'Stats', 'History', 'Comments'] as const;
type Tab = typeof TABS[number];

/* ─── Page ───────────────────────────────────────────────────────────────── */
const OfferPage: NextPageWithLayout = function OfferPage() {
  const router = useRouter();
  const { id } = router.query;
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [currentOwner, setCurrentOwner] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('Offers');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    fetch(`/api/offers/${id}`).then(async res => {
      if (res.ok) {
        const data = await res.json();
        setOffer(data.offer);
        setCurrentOwner(data.currentOwner);
      } else {
        setError('Offer not found');
      }
      setLoading(false);
    }).catch(() => { setError('Failed to load offer'); setLoading(false); });
  }, [id]);

  async function handleAccept() {
    if (!offer || !id) return;

    // If wallet not connected, open modal and stop — user clicks Accept again after connecting
    if (!tonConnectUI.wallet) {
      await tonConnectUI.openModal();
      return;
    }

    setSending(true); setError('');

    try {
      if (!offer.nftContract) throw new Error('No NFT contract');
      const wallet = tonConnectUI.wallet;

      // Seller transfers NFT to buyer
      const sellerAddr = Address.parse(wallet.account.address);
      const buyerAddr = Address.parse(offer.buyerWallet);
      const nftAddr = Address.parse(offer.nftContract);

      const body = beginCell()
        .storeUint(0x5fcc3d14, 32)
        .storeUint(0, 64)
        .storeAddress(buyerAddr)
        .storeAddress(sellerAddr)
        .storeBit(false)
        .storeCoins(toNano('0.01'))
        .storeBit(false)
        .endCell();

      await tonConnectUI.sendTransaction({
        validUntil: Math.round(Date.now() / 1000) + 300,
        messages: [{
          address: nftAddr.toString(),
          amount: toNano('0.05').toString(),
          payload: body.toBoc().toString('base64'),
        }],
      });

      // Step 4: Mark offer complete in backend
      await fetch(`/api/offers/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete' }),
      });

      setOffer(prev => prev ? { ...prev, status: 'completed' } : null);
      setShowModal(false);
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally { setSending(false); }
  }

  /* ── Derived display values ───────────────────────────────────────────── */
  const nftName = offer?.nftName || offer?.sellerUsername || '';
  const cleanName = nftName.replace('@', '');
  const username = cleanName ? `@${cleanName}` : '';
  const domain = cleanName ? `${cleanName}.t.me` : '';

  const price = offer?.price ?? 0;
  const fee = Math.round(price * 0.01 * 100) / 100;   // 1% market fee
  const royalty = 0;
  const youReceive = Math.round((price - fee - royalty) * 100) / 100;

  const shortWallet = offer
    ? `${offer.buyerWallet.slice(0, 8)}...${offer.buyerWallet.slice(-4)}`
    : '';

  const offerDate = offer
    ? new Date(offer.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) +
    ', ' +
    new Date(offer.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    : '';

  /* ── Loading / Error states ───────────────────────────────────────────── */
  if (loading) return (
    <div className={styles.page}>
      <div className={styles.loadingState}>
        <div className={styles.loadingSpinner} />
        <p>Loading offer…</p>
      </div>
    </div>
  );

  if (error || !offer) return (
    <div className={styles.page}>
      <div className={styles.errorState}>
        <p>{error || 'Offer not found'}</p>
        <Link href="/" className={styles.backHomeBtn}>Back to Home</Link>
      </div>
    </div>
  );

  /* ── Main render ─────────────────────────────────────────────────────── */
  return (
    <>
      <Head>
        <title>{username || 'Offer'} — Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </Head>

      <div className={styles.page}>

        <Header />

        {/* ── NFT Banner Container ────────────────────────────────────── */}
        <div className={styles.bannerContainer}>
          
          <div className={styles.nftImageSquare}>
            {/* Top actions inside the NFT image area */}
            <div className={styles.bannerActions}>
              <button className={styles.likeBtn}>
                <HeartIcon /> 1
              </button>
              <div className={styles.bannerRightIcons}>
                <button className={styles.bannerIconBtn}><BellIcon /></button>
                <button className={styles.bannerIconBtn}><ShareIcon /></button>
                <button className={styles.bannerIconBtn}><DotsV /></button>
              </div>
            </div>

            {/* The actual visual content of the NFT */}
            {offer.nftImage ? (
              <img src={offer.nftImage} alt={username} className={styles.bannerImgLarge} />
            ) : (
              <div className={styles.generatedNftContent}>
                <svg className={styles.tgLogoBig} viewBox="0 0 240 240" fill="none">
                  <defs>
                    <linearGradient id="tgG" x1="120" y1="0" x2="120" y2="240" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2AABEE"/><stop offset="1" stopColor="#229ED9"/>
                    </linearGradient>
                  </defs>
                  <circle cx="120" cy="120" r="120" fill="url(#tgG)"/>
                  <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
                  <path d="M112 144l27 19-9-45-18 26z" fill="#fff"/>
                </svg>
                {/* Username badge */}
                <div className={styles.usernameBadge}>
                  <span className={`${styles.usernameText} ${nunito.className}`}>{username}</span>
                </div>
                {/* Domain */}
                <p className={`${styles.domainText} ${nunito.className}`}>{domain}</p>
              </div>
            )}
          </div>

        </div>

        {/* ── NFT Info ────────────────────────────────────────────────── */}
        <div className={styles.nftInfo}>
          <div className={styles.nftTitleRow}>
            <h1 className={styles.nftTitle}>{username}</h1>
            <span className={styles.notForSaleBadge}>Not For Sale</span>
          </div>

          <div className={styles.collectionRow}>
            <div className={styles.collectionAvatarWrap}>
              <svg width="18" height="18" viewBox="0 0 240 240" fill="none">
                <circle cx="120" cy="120" r="120" fill="#229ED9" />
                <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff" />
              </svg>
            </div>
            <span className={styles.collectionName}>Anonymous Numbers</span>
            <VerifiedIcon />
            <ChevronRight />
          </div>

          <div className={styles.actionRow}>
            <button className={styles.putOnSaleBtn}>
              <PutOnSaleIcon /> Put on Sale
            </button>
            <button className={styles.transferBtn}>
              <TransferIcon /> Transfer NFT
            </button>
          </div>

          <button className={styles.changeBgBtn}>
            <ChangeBgIcon /> Change background
          </button>
        </div>

        {/* ── Tabs ────────────────────────────────────────────────────── */}
        <div className={styles.tabsOuter}>
          <div className={styles.tabs}>
            {TABS.map(t => (
              <button
                key={t}
                className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(t)}
              >{t}</button>
            ))}
          </div>
        </div>

        {/* ── Tab content ─────────────────────────────────────────────── */}
        {activeTab === 'Offers' ? (
          <div className={styles.offersList}>
            {offer.status === 'completed' && (
              <div className={styles.completedBanner}>✅ This offer has been completed</div>
            )}
            <div className={styles.offerRow}>
              {/* Buyer avatar */}
              <div className={styles.offerAvatar}>
                <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                  <circle cx="21" cy="21" r="21" fill="#2a2d3a" />
                  <circle cx="21" cy="16" r="7" fill="#4a4d60" />
                  <ellipse cx="21" cy="34" rx="11" ry="7" fill="#4a4d60" />
                </svg>
              </div>

              {/* Offer meta */}
              <div className={styles.offerMeta}>
                <div className={styles.offerAmountRow}>
                  <span className={styles.offerAmount}>{price} GRAM</span>
                </div>
                <div className={styles.offerWallet}>{shortWallet} {offerDate}</div>
                <div className={styles.offerType}>Collection offer</div>
              </div>

              {/* Show offer button */}
              {offer.status === 'pending' && (
                <button className={styles.showOfferBtn} onClick={() => setShowModal(true)}>
                  Show offer
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className={styles.emptyTab}>
            <p className={styles.emptyTabText}>No {activeTab.toLowerCase()} available</p>
          </div>
        )}
      </div>

      {/* ── Scroll spacer ──────────────────────────────────────────────────── */}
      <div className={styles.scrollSpacer} />

      {/* ── Bottom Nav ──────────────────────────────────────────────────── */}
      <BottomNav />

      {/* ── Check the Details Modal ─────────────────────────────────────── */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalSheet} onClick={e => e.stopPropagation()}>
            {/* Handle bar */}
            <div className={styles.modalHandle} />

            {/* Header */}
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Check the Details</h2>
              <button className={styles.modalCloseBtn} onClick={() => setShowModal(false)}>
                <CloseIcon />
              </button>
            </div>

            {/* NFT card */}
            <div className={styles.modalNftCard}>
              <div className={styles.modalNftImgWrap}>
                {offer.nftImage
                  ? <img src={offer.nftImage} alt={username} className={styles.modalNftImg} />
                  : <div className={styles.modalNftImgFallback}><TgLogo /></div>
                }
              </div>
              <div>
                <div className={styles.modalNftName}>{username}</div>
                <div className={styles.modalNftCollection}>Anonymous Numbers</div>
              </div>
            </div>

            {/* Fee table */}
            <div className={styles.feeTable}>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>Offer</span>
                <span className={styles.feeValue}>{price} GRAM</span>
              </div>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>
                  Marketplace fee
                  <span className={styles.feeAddr}> · EQ...gPYM</span>
                  <span className={styles.feeInfo}> ⓘ</span>
                </span>
                <span className={styles.feeValue}>{fee} GRAM</span>
              </div>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>
                  Royalty
                  <span className={styles.feeAddr}> · EQ...a9nE</span>
                  <span className={styles.feeInfo}> ⓘ</span>
                </span>
                <span className={styles.feeValue}>{royalty} GRAM</span>
              </div>
            </div>

            {/* You Receive */}
            <div className={styles.receiveRow}>
              <span className={styles.receiveLabel}>You Receive</span>
              <span className={styles.receiveValue}>{youReceive} GRAM</span>
            </div>

            {/* Error */}
            {error && <div className={styles.errorMsg}>{error}</div>}

            {/* Actions */}
            <div className={styles.modalActions}>
              <button
                className={styles.acceptBtn}
                onClick={handleAccept}
                disabled={sending || offer.status === 'completed'}
              >
                {sending ? 'Processing…' : !walletAddress ? 'Connect Wallet' : 'Accept Offer'}
              </button>
              <button className={styles.cartIconBtn}>
                <CartIcon />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

OfferPage.noLayout = true;
export default OfferPage;
