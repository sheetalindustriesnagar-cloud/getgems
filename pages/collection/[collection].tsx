import Head from 'next/head';
import { useRouter } from 'next/router';
import { collections, mockNFTs, giftTypes } from '@/data/mock';
import { NFTCard } from '@/components/shared/NFTCard';
import { formatPrice, formatNumber } from '@/utils/formatters';
import styles from '@/styles/Collection.module.css';

export default function CollectionPage() {
  const router = useRouter();
  const { collection: id } = router.query;
  const collection = collections.find((c) => c.id === id);
  const nfts = mockNFTs.filter((n) => n.collection.id === id);

  const isGift = typeof id === 'string' && id.startsWith('gift_');
  const giftSlug = isGift ? id!.replace('gift_', '') : '';
  const gift = isGift ? giftTypes.find((g) => g.slug === giftSlug) : null;

  if (!collection && !gift) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>Loading collection...</div>
      </div>
    );
  }

  if (gift) {
    return (
      <>
        <Head>
          <title>{`${gift.name} — Getgems`}</title>
        </Head>
        <div className={styles.bannerWrap} style={{ background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)' }}>
          <div className={styles.bannerGradient} />
          <div className={styles.bannerContent}>
            <div className={styles.headerInfo}>
              <img src={`https://nft.fragment.com/collection/${gift.slug}.webp`} alt={gift.name} className={styles.avatar} />
              <div className={styles.headerText}>
                <div className={styles.nameRow}>
                  <h1 className={styles.name}>{gift.name}</h1>
                  <span className={styles.verified}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </span>
                </div>
                <p className={styles.description}>A collectible Telegram Gift NFT. Minted {formatNumber(gift.count)} times.</p>
              </div>
            </div>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>{formatNumber(gift.count)}</span>
                <span className={styles.statLabel}>Total Minted</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>{formatNumber(520000)}</span>
                <span className={styles.statLabel}>Collectors</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.pageOuter}>
          <div className={styles.page}>
            <div className={styles.toolbar}>
              <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.tabActive}`}>Items</button>
              </div>
            </div>
            <div className={styles.grid}>
              {[1,2,3,4].map((i) => (
                <NFTCard key={`gift-${gift.slug}-${i}`} nft={{
                  id: `${gift.slug}-${i}`,
                  name: `${gift.name} #${i}`,
                  image: `https://nft.fragment.com/collection/${gift.slug}.webp`,
                  collection: { id: id as string, name: gift.name, image: `https://nft.fragment.com/collection/${gift.slug}.webp` },
                  owner: { id: 'gift-contract', name: 'Gift Contract' },
                  price: `${(0.5 + i * 0.3).toFixed(1)} TON`,
                  isOnSale: true,
                  isAuction: false,
                  createdAt: new Date().toISOString(),
                  rarity: i === 1 ? 'Legendary' : i === 2 ? 'Epic' : 'Common',
                }} />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{`${collection!.name} — Getgems`}</title>
        <meta name="description" content={collection!.description} />
      </Head>

      <div className={styles.bannerWrap}>
        <div className={styles.bannerGradient} />
        <div className={styles.bannerContent}>
          <div className={styles.headerInfo}>
            <img src={collection!.image} alt={collection!.name} className={styles.avatar} />
            <div className={styles.headerText}>
              <div className={styles.nameRow}>
                <h1 className={styles.name}>{collection!.name}</h1>
                {collection!.verified && (
                  <span className={styles.verified}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </span>
                )}
              </div>
              {collection!.description && (
                <p className={styles.description}>{collection!.description}</p>
              )}
            </div>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>{formatPrice(collection!.floorPrice || '0')}</span>
              <span className={styles.statLabel}>Floor Price</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{formatPrice(collection!.totalVolume || '0')}</span>
              <span className={styles.statLabel}>Total Volume</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{formatNumber(collection!.totalItems)}</span>
              <span className={styles.statLabel}>Items</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{formatNumber(collection!.totalOwners)}</span>
              <span className={styles.statLabel}>Owners</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.pageOuter}>
        <div className={styles.page}>
          <div className={styles.toolbar}>
            <div className={styles.tabs}>
              <button className={`${styles.tab} ${styles.tabActive}`}>Items</button>
              <button className={styles.tab}>Activity</button>
              <button className={styles.tab}>Analytics</button>
            </div>
            <div className={styles.filters}>
              <select className={styles.select}>
                <option>All items</option>
                <option>Buy now</option>
                <option>On auction</option>
                <option>New</option>
              </select>
              <select className={styles.select}>
                <option>Sort by: Recent</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Oldest</option>
              </select>
            </div>
          </div>

          <div className={styles.grid}>
            {nfts.map((nft) => (
              <NFTCard key={nft.id} nft={nft} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
