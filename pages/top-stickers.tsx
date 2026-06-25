import Head from 'next/head';
import { giftTypes } from '@/data/mock';
import Link from 'next/link';
import { formatNumber } from '@/utils/formatters';
import giftStyles from '@/styles/Gifts.module.css';
import rankStyles from '@/styles/RankTable.module.css';

const STICKER_LIKE = giftTypes.filter((g) =>
  ['toybears', 'witchhats', 'vicecream', 'lolpops', 'snoopdoggs', 'icecreams', 'chillflames'].includes(g.slug)
);

export default function TopStickersPage() {
  return (
    <>
      <Head>
        <title>Top Stickers — Getgems</title>
      </Head>
      <div className={giftStyles.hero} style={{ background: 'linear-gradient(135deg, #8e44ad 0%, #3498db 100%)' }}>
        <div className={giftStyles.heroContent}>
          <h1 className={giftStyles.heroTitle}>Top Stickers</h1>
          <p className={giftStyles.heroSubtitle}>Popular sticker NFTs available on Getgems.</p>
        </div>
      </div>
      <div className={giftStyles.page}>
        <div className={rankStyles.rankTable}>
          <div className={rankStyles.rankHeader}>
            <span className={rankStyles.rankColRank}>#</span>
            <span className={rankStyles.rankColGift}>Sticker</span>
            <span className={rankStyles.rankColMinted}>Minted</span>
          </div>
          {STICKER_LIKE.map((gift, i) => (
            <Link
              key={gift.slug}
              href={`/collection/gift_${gift.slug}`}
              className={rankStyles.rankRow}
            >
              <span className={rankStyles.rankColRank}>{i + 1}</span>
              <span className={rankStyles.rankColGift}>
                <img src={`https://nft.fragment.com/collection/${gift.slug}.webp`} alt="" className={rankStyles.rankIcon} />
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
