import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTonConnectUI } from '@tonconnect/ui-react';
import styles from '@/styles/OfferPage.module.css';

type Tab = 'Details' | 'Offers' | 'Stats' | 'History' | 'Comments';

export default function OfferPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('Offers');
  const [showModal, setShowModal] = useState(false);
  const [tonConnectUI] = useTonConnectUI();

  const user        = (router.query.user        as string) || 'prosapy';
  const amount      = (router.query.amount      as string) || '5.57';
  const fee         = (router.query.fee         as string) || '0.05';
  const royalty     = (router.query.royalty     as string) || '0';
  const receive     = (router.query.receive     as string) || String((parseFloat(amount) - parseFloat(fee)).toFixed(2));
  const feeAddr     = (router.query.feeAddr     as string) || 'EQ...gPYM';
  const royaltyAddr = (router.query.royaltyAddr as string) || 'EQ...a9nE';
  const usd         = (router.query.usd         as string) || '';
  const img         = (router.query.img         as string) || ''; // image URL sent to bot

  const username = user.startsWith('@') ? user : `@${user}`;
  const domain   = `${user.replace('@','')}.t.me`;

  const handleAcceptOffer = async () => {
    setShowModal(false);
    await tonConnectUI.openModal();
  };

  return (
    <>
      <Head>
        <title>Offer — {username} · Getgems</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
        <meta name="description" content={`Offer of ${amount} GRAM for ${username}`} />
      </Head>

      <div className={styles.page}>
        {/* ── Top bar ── */}
        <div className={styles.topBar}>
          <Link href="/" className={styles.backBtn}>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M7 1L1 7l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </Link>
          <div className={styles.topLogo}>
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path d="M6 8L2 16l4 8h20l4-8-4-8H6z" fill="#fff" opacity=".9"/>
            </svg>
            <span>getgems</span>
          </div>
          <div className={styles.topActions}>
            <button className={styles.iconBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <button className={styles.iconBtn}>
              <svg width="4" height="16" viewBox="0 0 4 20" fill="currentColor"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="10" r="2"/><circle cx="2" cy="18" r="2"/></svg>
            </button>
          </div>
        </div>

        {/* ── NFT Banner ── */}
        <div className={styles.nftBanner}>
          <div className={styles.bannerActions}>
            <button className={styles.likeBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              1
            </button>
            <div className={styles.bannerRight}>
              <button className={styles.iconBtnSm}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </button>
              <button className={styles.iconBtnSm}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              </button>
              <button className={styles.iconBtnSm}>
                <svg width="4" height="14" viewBox="0 0 4 18" fill="currentColor"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/></svg>
              </button>
            </div>
          </div>

          {/* NFT image — from bot upload or fallback Telegram SVG */}
          <div className={styles.nftImageWrap}>
            {img ? (
              <img src={img} alt={username} className={styles.nftImageUploaded} />
            ) : (
              <svg width="60" height="60" viewBox="0 0 240 240" fill="none">
                <defs>
                  <linearGradient id="tg" x1="120" y1="0" x2="120" y2="240" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2AABEE"/>
                    <stop offset="1" stopColor="#229ED9"/>
                  </linearGradient>
                </defs>
                <circle cx="120" cy="120" r="120" fill="url(#tg)"/>
                <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
                <path d="M112 144l27 19-9-45-18 26z" fill="#fff"/>
              </svg>
            )}
          </div>

          {/* Username badge */}
          <div className={styles.nftBadge}>
            <span className={styles.nftBadgeText}>{username}</span>
          </div>
          <p className={styles.nftDomain}>{domain}</p>
        </div>

        {/* ── NFT Info ── */}
        <div className={styles.nftInfo}>
          <div className={styles.nftTitleRow}>
            <h1 className={styles.nftTitle}>{username}</h1>
            <span className={styles.notForSale}>Not For Sale</span>
          </div>
          <div className={styles.collectionRow}>
            <div className={styles.collectionAvatar}>
              <svg width="18" height="18" viewBox="0 0 240 240" fill="none">
                <circle cx="120" cy="120" r="120" fill="#229ED9"/>
                <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
              </svg>
            </div>
            <span className={styles.collectionName}>Telegram Usernames</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0098EA"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
          <div className={styles.actionBtns}>
            <button className={styles.primaryBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
              Put on Sale
            </button>
            <button className={styles.secondaryBtn}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="8 17 12 21 16 17"/><line x1="12" y1="3" x2="12" y2="21"/></svg>
              Transfer NFT
            </button>
          </div>
          <button className={styles.changeBgBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Change background
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className={styles.tabsOuter}>
          <div className={styles.tabs}>
            {(['Details','Offers','Stats','History','Comments'] as Tab[]).map(t => (
              <button
                key={t}
                className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(t)}
              >{t}</button>
            ))}
          </div>
        </div>

        {/* ── Tab Content ── */}
        {activeTab === 'Offers' ? (
          <div className={styles.offersList}>
            <div className={styles.offerRow}>
              <div className={styles.offerAvatar}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="20" fill="#2a2a3a"/>
                  <circle cx="20" cy="15" r="7" fill="#5a5a7a"/>
                  <ellipse cx="20" cy="33" rx="11" ry="7" fill="#5a5a7a"/>
                </svg>
              </div>
              <div className={styles.offerMeta}>
                <div className={styles.offerAmount}>
                  {amount} GRAM
                  {usd && <span className={styles.offerUsd}> · {usd}</span>}
                </div>
                <div className={styles.offerSub}>Collection offer</div>
              </div>
              <button className={styles.showOfferBtn} onClick={() => setShowModal(true)}>
                Show offer
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.emptyTab}>
            <p className={styles.emptyTabText}>No {activeTab.toLowerCase()} yet</p>
          </div>
        )}
      </div>

      {/* ── Check the Details Modal ── */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modalSheet} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHandle} />
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>Check the Details</h2>
              <button className={styles.modalClose} onClick={() => setShowModal(false)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* NFT Card in modal — shows uploaded image */}
            <div className={styles.modalNftCard}>
              <div className={styles.modalNftImg}>
                {img ? (
                  <img src={img} alt={username} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }} />
                ) : (
                  <svg width="26" height="26" viewBox="0 0 240 240" fill="none">
                    <circle cx="120" cy="120" r="120" fill="#229ED9"/>
                    <path d="M91 163l-3-27 72-63-80 54 11 36z" fill="#fff"/>
                  </svg>
                )}
              </div>
              <div>
                <div className={styles.modalNftName}>{username}</div>
                <div className={styles.modalNftCollection}>Telegram Usernames</div>
              </div>
            </div>

            {/* Fee breakdown */}
            <div className={styles.feeTable}>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>Offer</span>
                <span className={styles.feeValue}>{amount} GRAM</span>
              </div>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>
                  Marketplace fee
                  <span className={styles.feeAddr}> · {feeAddr}</span>
                  <button className={styles.infoBtn}>ⓘ</button>
                </span>
                <span className={styles.feeValue}>{fee} GRAM</span>
              </div>
              <div className={styles.feeRow}>
                <span className={styles.feeLabel}>
                  Royalty
                  <span className={styles.feeAddr}> · {royaltyAddr}</span>
                  <button className={styles.infoBtn}>ⓘ</button>
                </span>
                <span className={styles.feeValue}>{royalty} GRAM</span>
              </div>
            </div>

            <div className={styles.receiveRow}>
              <span className={styles.receiveLabel}>You Receive</span>
              <span className={styles.receiveValue}>{receive} GRAM</span>
            </div>

            {/* Actions */}
            <div className={styles.modalActions}>
              <button className={styles.acceptBtn} onClick={handleAcceptOffer}>
                Accept Offer
              </button>
              <button className={styles.cartBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
