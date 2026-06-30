import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { localGifts } from '@/data/gifts';
import styles from '@/styles/MyItems.module.css';

const types = ['all', 'Diamond Ring', 'Input Key', 'Khabib\u2019s Papakha', 'Scared Cat', 'Small Harvest God', 'Snoop Cigar', 'Swiss Watch', 'Toy Bear', 'Victory Medal', 'Vintage Cigar', 'TON Email Name', 'Anonymous Telegram Number'];

export default function GiftsCollectionPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? localGifts : localGifts.filter(g => g.type === filter);

  return (
    <>
      <Head><title>Gifts Collection — Getgems</title></Head>
      <div className={styles.page}>
        <h1 className={styles.title}>Gifts Collection</h1>
        <div className={styles.tabs} style={{ overflowX: 'auto', flexWrap: 'nowrap', width: '100%' }}>
          {types.map(type => (
            <button
              key={type}
              className={`${styles.tab} ${filter === type ? styles.tabActive : ''}`}
              onClick={() => setFilter(type)}
              style={{ whiteSpace: 'nowrap' }}
            >
              {type === 'all' ? 'All' : type}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {filtered.map(gift => (
            <Link key={gift.id} href={`/nft/${gift.id}`} style={cardStyles}>
              <div style={imgWrapStyles}>
                <img src={gift.image} alt={gift.name} style={imgStyles} loading="lazy" />
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: 13, color: 'var(--foreground_tertiary)', marginBottom: 2 }}>{gift.type}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--foreground_primary)' }}>{gift.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

const cardStyles = {
  display: 'flex', flexDirection: 'column' as const,
  background: 'var(--background_tint_card)',
  borderRadius: 'var(--radius_cards_small, 16px)',
  overflow: 'hidden',
  textDecoration: 'none',
  transition: 'transform 0.15s',
};

const imgWrapStyles = {
  aspectRatio: '1',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'var(--background_tint_card)',
};

const imgStyles = {
  width: '100%',
  height: '100%',
  objectFit: 'cover' as const,
};
