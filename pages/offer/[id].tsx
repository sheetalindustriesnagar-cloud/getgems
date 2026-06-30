import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { beginCell, Address, toNano } from '@ton/ton';
import Link from 'next/link';
import { Offer } from '@/types';
import styles from '@/styles/OfferPage.module.css';

function OfferPage() {
  
  const router = useRouter();
  const { id } = router.query;
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [nftName, setNftName] = useState('');
  const [sending, setSending] = useState(false);
  const [activeTab, setActiveTab] = useState('Offers');

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    fetch(`/api/offers/${id}`).then(async res => {
      if (res.ok) {
        const data = await res.json();
        setOffer(data.offer);
        if (data.offer.nftName) setNftName(data.offer.nftName);
      }
    });
  }, [id]);

  async function handleTransfer() {
    if (!walletAddress || !id || !offer) return;
    setSending(true);
    try {
      if (!offer.nftContract) {
        throw new Error('No NFT selected.');
      }
      const body = beginCell()
        .storeUint(0x5fcc3d14, 32)
        .storeUint(0, 64)
        .storeAddress(Address.parse(offer.buyerWallet))
        .storeAddress(Address.parse(walletAddress))
        .storeBit(false)
        .storeCoins(toNano('0.01'))
        .storeBit(false)
        .endCell();

      const nftAddress = Address.parse(offer.nftContract).toString();

      await tonConnectUI.sendTransaction({
        validUntil: Math.round(Date.now() / 1000) + 300,
        messages: [{
          address: nftAddress,
          amount: toNano('0.02').toString(),
          payload: body.toBoc().toString('base64'),
        }],
      });

      await fetch(`/api/offers/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete' }),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={styles.page}>
      <Head><title>{nftName} - GetGems</title></Head>

      <div className={styles.topBar}>
        <button onClick={() => router.back()} className={styles.backBtn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          Back
        </button>
        <div className={styles.topLogo}>
          <img src="/logo.jpg" alt="logo" style={{ height: 28, objectFit: 'contain' }} />
        </div>
        <div className={styles.topActions}>
          <button className={styles.iconBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <button className={styles.iconBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
          </button>
        </div>
      </div>

      <div className={styles.nftBanner}>
        <div className={styles.bannerActions}>
          <button className={styles.likeBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            1
          </button>
          <div className={styles.bannerRight}>
            <button className={styles.iconBtnSm}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            </button>
            <button className={styles.iconBtnSm}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3v18l9-9-9-9z" fill="none"/></svg>
            </button>
            <button className={styles.iconBtnSm}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
            </button>
          </div>
        </div>

        <div className={styles.nftImageWrap}>
          <svg width="80" height="80" viewBox="0 0 240 240" fill="none">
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
        </div>
        
        {nftName && (
           <div className={styles.nftDomainWrap}>
              <div className={styles.domainBox}>{nftName}</div>
              <div className={styles.domainSub}>{nftName.replace('@', '')}.t.me</div>
           </div>
        )}
      </div>

      <div className={styles.nftInfo}>
        <div className={styles.nftTitleRow}>
          <h1 className={styles.nftTitle}>{nftName}</h1>
          <span className={styles.notForSale}>Not For Sale</span>
        </div>
        
        <div className={styles.collectionRow}>
          <div className={styles.collectionAvatar}>
            <div className={styles.telegramIcon}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.06-.2-.06-.06-.15-.04-.22-.03-.1.02-1.63 1.03-4.6 3.03-.43.3-.83.45-1.19.44-.4-.01-1.17-.23-1.74-.41-.7-.23-1.25-.35-1.2-.74.02-.2.27-.4.74-.6 2.91-1.27 4.86-2.11 5.84-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"/></svg>
            </div>
          </div>
          <span className={styles.collectionName}>Telegram Usernames</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#007aff" stroke="none" style={{marginLeft: '-2px'}}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--foreground_tertiary)'}}><polyline points="9 18 15 12 9 6"></polyline></svg>
        </div>

        <div className={styles.actionBtns}>
          <button className={styles.primaryBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-8"/><path d="M8 12l4-4 4 4"/></svg>
            Put on Sale
          </button>
          <button className={styles.secondaryBtn} onClick={handleTransfer} disabled={sending}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            {sending ? 'Sending...' : 'Transfer NFT'}
          </button>
        </div>

        <button className={styles.changeBgBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Change background
        </button>
      </div>

      <div className={styles.tabsOuter}>
        <div className={styles.tabs}>
          {['Details', 'Offers', 'Stats', 'History', 'Comments'].map(tab => (
            <button 
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      <div className={styles.offersList}>
         {activeTab === 'Offers' && offer?.price && (
             <div className={styles.offerContent}>
                <div className={styles.offerPrice}>{offer.price} GRAM</div>
                <div className={styles.offerUsd}>~$0.04</div>
             </div>
         )}
      </div>
    </div>
  );
}

export default OfferPage;
