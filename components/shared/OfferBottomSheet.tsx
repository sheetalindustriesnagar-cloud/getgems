import { useState, useCallback, useEffect } from 'react';
import { truncateAddress } from '@/utils/formatters';
import styles from '@/styles/OfferBottomSheet.module.css';

interface OfferData {
  buyerWallet: string;
  price: number;
  usdAmount: string;
  type: string;
  date: string;
  marketplaceFee: number;
  royalty: number;
  youReceive: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  nftName: string;
  nftImage: string;
  collectionName: string;
  offer: OfferData;
  onAccept: () => void;
}

export function OfferBottomSheet({ open, onClose, nftName, nftImage, collectionName, offer, onAccept }: Props) {
  const [accepting, setAccepting] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!open) {
      setAccepting(false);
      setAccepted(false);
    }
  }, [open]);

  const handleAccept = useCallback(async () => {
    setAccepting(true);
    await new Promise(r => setTimeout(r, 2000));
    setAccepted(true);
    onAccept();
    setTimeout(() => {
      onClose();
    }, 1500);
  }, [onAccept, onClose]);

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={styles.sheet}>
        <div className={styles.handle} />

        <button className={styles.closeBtn} onClick={onClose} disabled={accepting}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className={styles.title}>Accept Offer</h2>

        <div className={styles.preview}>
          <img src={nftImage} alt={nftName} className={styles.previewImage} />
          <div className={styles.previewInfo}>
            <div className={styles.previewName}>{nftName}</div>
            <div className={styles.previewCollection}>{collectionName}</div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.offerSection}>
          <div className={styles.offerHeader}>
            <div className={styles.buyerAvatar}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <div>
              <div className={styles.amount}>{offer.price} TON</div>
              <div className={styles.usd}>{offer.usdAmount}</div>
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Buyer</span>
              <span className={styles.detailValue}>{truncateAddress(offer.buyerWallet)}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Type</span>
              <span className={styles.detailValue}>{offer.type}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Date</span>
              <span className={styles.detailValue}>{offer.date}</span>
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.breakdown}>
          <h3 className={styles.breakdownTitle}>Breakdown</h3>
          <div className={styles.breakdownRow}>
            <span>Marketplace Fee</span>
            <span>{offer.marketplaceFee} TON</span>
          </div>
          <div className={styles.breakdownRow}>
            <span>Royalty</span>
            <span>{offer.royalty} TON</span>
          </div>
          <div className={styles.divider} />
          <div className={`${styles.breakdownRow} ${styles.totalRow}`}>
            <span>You Receive</span>
            <span className={styles.totalValue}>{offer.youReceive} TON</span>
          </div>
        </div>

        <button
          className={`${styles.acceptBtn} ${accepted ? styles.success : ''}`}
          onClick={handleAccept}
          disabled={accepting || accepted}
        >
          {accepting ? (
            <>
              <span className={styles.spinner} />
              Processing...
            </>
          ) : accepted ? (
            <>
              <svg className={styles.checkmark} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Offer Accepted!
            </>
          ) : (
            'Accept Offer'
          )}
        </button>
      </div>
    </div>
  );
}
