import Head from 'next/head';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useTonAddress } from '@tonconnect/ui-react';
import { mockNFTs } from '@/data/mock';
import { formatPrice, formatUsd, truncateAddress, timeAgo } from '@/utils/formatters';
import { SendNFTModal } from '@/components/shared/SendNFTModal';
import { OfferBottomSheet } from '@/components/shared/OfferBottomSheet';
import styles from '@/styles/NFTDetail.module.css';

type Tab = 'details' | 'offers' | 'stats' | 'history' | 'comments';

const TON_USD_RATE = 2.89;

const mockHistory = [
  { event: 'Listed for 25.5 TON', date: '2 days ago', from: null, to: 'Marketplace' },
  { event: 'Minted', date: '6 months ago', from: null, to: 'Creator' },
];

const mockComments = [
  { id: '1', user: 'NFTHunter', avatar: 'https://i.pravatar.cc/100?u=2', text: 'Beautiful piece! The colors are stunning.', date: '1 day ago' },
  { id: '2', user: 'BlockchainBuddy', avatar: 'https://i.pravatar.cc/100?u=3', text: 'Love the rarity on this one 🔥', date: '3 days ago' },
];

const mockStats = { views: 142, favorites: 8, floorPrice: '25.5 TON', marketCap: '76.5 TON' };

export default function NFTDetailPage() {
  const router = useRouter();
  const { nft: id } = router.query;
  const nft = mockNFTs.find((n) => n.id === id);
  const walletAddress = useTonAddress();
  const [sendOpen, setSendOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('details');
  const [hasOffer, setHasOffer] = useState(true);
  const [offerOpen, setOfferOpen] = useState(false);

  const mockOffer = useMemo(() => nft?.isOnSale ? {
    buyerWallet: 'EQAx2x9MnK8pQ3rS6tU9vW2yZ5aB8cD1eF4gH7jL0mN3oP6q',
    price: 0.80,
    usdAmount: formatUsd(0.80 * TON_USD_RATE),
    type: 'Private Offer',
    date: 'Today, 4:15 PM',
    marketplaceFee: 0.01,
    royalty: 0,
    youReceive: 0.79,
  } : null, [nft]);

  if (!nft) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400, color: 'var(--foreground_secondary)' }}>
        Loading NFT...
      </div>
    );
  }

  const tabs: { key: Tab; label: string; count?: number }[] = [
    { key: 'details', label: 'Details' },
    { key: 'offers', label: 'Offers', count: hasOffer && nft.isOnSale && mockOffer ? 1 : 0 },
    { key: 'stats', label: 'Stats' },
    { key: 'history', label: 'History' },
    { key: 'comments', label: 'Comments', count: mockComments.length },
  ];

  return (
    <>
      <Head>
        <title>{`${nft.name} — Getgems`}</title>
        <meta name="description" content={nft.description} />
      </Head>

      <div className={styles.page}>
        <div className={styles.imageSection}>
          <div className={styles.imageWrap}>
            <img src={nft.image} alt={nft.name} className={styles.image} />
          </div>

          <div className={styles.ownerSection}>
            <img
              src={nft.owner.avatar || `https://i.pravatar.cc/100?u=${nft.owner.id}`}
              alt=""
              className={styles.ownerAvatar}
            />
            <div className={styles.ownerInfo}>
              <span className={styles.ownerLabel}>Owned by</span>
              <Link href={`/user/${nft.owner.id}`} className={styles.ownerName}>
                {nft.owner.name || truncateAddress(nft.owner.id)}
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.infoSection}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={`/collection/${nft.collection.id}`}>{nft.collection.name}</Link>
            <span>/</span>
            <span>{nft.name}</span>
          </div>

          <h1 className={styles.nftName}>{nft.name}</h1>

          <div className={styles.collectionRow}>
            <img src={nft.collection.image} alt="" className={styles.collectionAvatar} />
            <Link href={`/collection/${nft.collection.id}`} className={styles.collectionName}>
              {nft.collection.name}
            </Link>
            {nft.collection.verified && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accents_accent)">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            )}
          </div>

          <span className={`${styles.statusBadge} ${nft.isOnSale ? styles.statusForSale : styles.statusNotForSale}`}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
            {nft.isOnSale ? 'For Sale' : 'Not For Sale'}
          </span>

          {nft.isOnSale && nft.price && (
            <div className={styles.priceCard}>
              <span className={styles.priceLabel}>Current Price</span>
              <span className={styles.priceValue}>{formatPrice(nft.price)}</span>
              <button className={styles.buyBtn}>Buy Now</button>
            </div>
          )}

          {walletAddress && (
            <div className={styles.actions}>
              <button className={styles.saleBtn}>
                {nft.isOnSale ? 'Manage Listing' : 'Put on Sale'}
              </button>
              <button className={styles.transferBtn} onClick={() => setSendOpen(true)}>
                Transfer NFT
              </button>
            </div>
          )}

          <div className={styles.tabBar}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
                {tab.count != null && tab.count > 0 && (
                  <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--foreground_tertiary)' }}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className={styles.tabPanel}>
            {activeTab === 'details' && (
              <>
                {nft.description && (
                  <p className={styles.description}>{nft.description}</p>
                )}

                {nft.attributes && nft.attributes.length > 0 && (
                  <div className={styles.attributes}>
                    <h3 className={styles.attributesTitle}>Properties</h3>
                    <div className={styles.attributesGrid}>
                      {nft.attributes.map((attr, i) => (
                        <div key={i} className={styles.attributeCard}>
                          <span className={styles.attributeType}>{attr.traitType}</span>
                          <span className={styles.attributeValue}>{attr.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className={styles.details}>
                  <h3 className={styles.attributesTitle}>Details</h3>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Mint Address</span>
                    <span className={styles.detailValue}>{truncateAddress(nft.id, 6)}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Created</span>
                    <span className={styles.detailValue}>{timeAgo(nft.createdAt)}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Blockchain</span>
                    <span className={styles.detailValue}>TON</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'offers' && (
              <>
                {hasOffer && nft.isOnSale && mockOffer ? (
                  <div className={styles.offerCard}>
                    <div className={styles.offerCardTop}>
                      <div className={styles.offerBuyerAvatar}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                        </svg>
                      </div>
                      <div>
                        <div className={styles.offerPrice}>{mockOffer.price} TON</div>
                        <div className={styles.offerUsd}>{mockOffer.usdAmount}</div>
                      </div>
                    </div>
                    <div className={styles.offerMeta}>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Buyer</span>
                        <span className={styles.offerMetaValue}>{truncateAddress(mockOffer.buyerWallet)}</span>
                      </div>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Type</span>
                        <span className={styles.offerMetaValue}>{mockOffer.type}</span>
                      </div>
                      <div className={styles.offerMetaItem}>
                        <span className={styles.offerMetaLabel}>Date</span>
                        <span className={styles.offerMetaValue}>{mockOffer.date}</span>
                      </div>
                    </div>
                    <button className={styles.showOfferBtn} onClick={() => setOfferOpen(true)}>
                      Show Offer
                    </button>
                  </div>
                ) : (
                  <div className={styles.noOffers}>
                    <div className={styles.noOffersIcon}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
                        <line x1="9" y1="9" x2="9.01" y2="9" />
                        <line x1="15" y1="9" x2="15.01" y2="9" />
                      </svg>
                    </div>
                    <span className={styles.noOffersText}>No offers yet</span>
                    <span className={styles.noOffersSub}>Offers from buyers will appear here</span>
                  </div>
                )}
              </>
            )}

            {activeTab === 'stats' && (
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>Views</span>
                  <span className={styles.statValue}>{mockStats.views}</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>Favorites</span>
                  <span className={styles.statValue}>{mockStats.favorites}</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>Floor Price</span>
                  <span className={styles.statValue}>{mockStats.floorPrice}</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statLabel}>Market Cap</span>
                  <span className={styles.statValue}>{mockStats.marketCap}</span>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className={styles.historyList}>
                {mockHistory.map((item, i) => (
                  <div key={i} className={styles.historyItem}>
                    <div className={styles.historyDot} />
                    <div className={styles.historyContent}>
                      <span className={styles.historyEvent}>{item.event}</span>
                      <span className={styles.historyMeta}>{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'comments' && (
              <div className={styles.commentList}>
                {mockComments.map((c) => (
                  <div key={c.id} className={styles.commentItem}>
                    <img src={c.avatar} alt="" className={styles.commentAvatar} />
                    <div className={styles.commentBubble}>
                      <div className={styles.commentHeader}>
                        <span className={styles.commentUser}>{c.user}</span>
                        <span className={styles.commentDate}>{c.date}</span>
                      </div>
                      <span className={styles.commentText}>{c.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <SendNFTModal
            nftName={nft.name}
            nftImage={nft.image}
            contractAddress={nft.contractAddress}
            open={sendOpen}
            onClose={() => setSendOpen(false)}
          />

          {mockOffer && (
            <OfferBottomSheet
              open={offerOpen}
              onClose={() => setOfferOpen(false)}
              nftName={nft.name}
              nftImage={nft.image}
              collectionName={nft.collection.name}
              offer={mockOffer}
              onAccept={() => setHasOffer(false)}
            />
          )}
        </div>
      </div>
    </>
  );
}
