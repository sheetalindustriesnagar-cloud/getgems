import Head from 'next/head';
import { giftTypes } from '@/data/mock';
import Link from 'next/link';
import { formatNumber } from '@/utils/formatters';
import giftStyles from '@/styles/Gifts.module.css';
import rankStyles from '@/styles/RankTable.module.css';

export default function TopGiftsPage() {
  const sorted = [...giftTypes].sort((a, b) => b.count - a.count);

  return (
    <>
      <Head>
        <title>Top Telegram Gifts — Getgems</title>
      </Head>
      <div className={giftStyles.hero} style={{ background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)' }}>
        <div className={giftStyles.heroContent}>
          <h1 className={giftStyles.heroTitle}>Top Gifts</h1>
          <p className={giftStyles.heroSubtitle}>The most popular Telegram Gift NFTs ranked by total minted count.</p>
        </div>
      </div>
      <div className={giftStyles.page}>
        <div className={rankStyles.rankTable}>
          <div className={rankStyles.rankHeader}>
            <span className={rankStyles.rankColRank}>#</span>
            <span className={rankStyles.rankColGift}>Gift</span>
            <span className={rankStyles.rankColMinted}>Minted</span>
          </div>
          {sorted.map((gift, i) => (
            <Link
              key={gift.slug}
              href={`/collection/gift_${gift.slug}`}
              className={rankStyles.rankRow}
            >
              <span className={rankStyles.rankColRank}>{i + 1}</span>
              <span className={rankStyles.rankColGift}>
                <img
                  src={`https://nft.fragment.com/collection/${gift.slug}.webp`}
                  alt={gift.name}
                  className={rankStyles.rankIcon}
                />
                <span>{gift.name}</span>
              </span>
              <span className={rankStyles.rankColMinted}>{formatNumber(gift.count)}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
