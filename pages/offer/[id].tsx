import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react';
import { beginCell, Address, toNano } from '@ton/ton';
import Link from 'next/link';
import { Offer } from '@/types';

type PageStatus = 'loading' | 'not-found' | 'completed' | 'show';

interface NftItem {
  address: string;
  name: string;
  image: string;
  collectionName: string | null;
}

function formatAddress(addr?: string) {
  if (!addr || addr.length < 10) return '...';
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

const styles = {
  errorBox: {
    padding: 14,
    borderRadius: 'var(--radius_buttons_small)',
    background: 'var(--dynamic_red_alpha_10)',
    color: 'var(--dynamic_red)',
    fontSize: 13,
    marginTop: 16,
    lineHeight: 1.4,
  },
  primaryBtn: (disabled = false) => ({
    width: '100%',
    padding: '14px 24px',
    borderRadius: 'var(--radius_buttons_medium)',
    border: 'none',
    background: 'var(--accents_accent)',
    color: '#fff',
    fontWeight: 700,
    fontSize: 15,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    transition: 'opacity var(--transition_duration_fast)',
  }),
  card: {
    padding: 14,
    borderRadius: 'var(--radius_buttons_medium)',
    background: 'var(--background_tint_card)',
    fontSize: 12,
    color: 'var(--foreground_secondary)',
    marginBottom: 4,
    fontWeight: 500,
  },
};

export default function OfferPage() {
  const router = useRouter();
  const { id } = router.query;
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [nftName, setNftName] = useState('');
  const [nftImage, setNftImage] = useState('');
  const [status, setStatus] = useState<PageStatus>('loading');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [txHash, setTxHash] = useState('');

  const [nfts, setNfts] = useState<NftItem[]>([]);
  const [loadingNfts, setLoadingNfts] = useState(false);
  const [selectedNft, setSelectedNft] = useState<string | null>(null);
  const [savingNft, setSavingNft] = useState(false);

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    fetch(`/api/offers/${id}`).then(async res => {
      if (!res.ok) { setStatus('not-found'); return; }
      const data = await res.json();
      setOffer(data.offer);
      setNftName(data.offer.nftName || '');
      setNftImage(data.offer.nftImage || '');
      if (data.offer.status === 'completed') {
        setStatus('completed');
      } else {
        setStatus('show');
      }
    });
  }, [id]);

  useEffect(() => {
    if (!walletAddress || !offer || offer.nftContract) return;
    setLoadingNfts(true);
    fetch(`/api/nfts?owner=${walletAddress}`)
      .then(r => r.json())
      .then(data => setNfts(data.items || []))
      .catch(() => {})
      .finally(() => setLoadingNfts(false));
  }, [walletAddress, offer]);

  async function handleSelectNft(nftAddress: string) {
    setSavingNft(true);
    setError('');
    try {
      const res = await fetch(`/api/offers/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'select-nft', nftContract: nftAddress }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }
      setSelectedNft(nftAddress);
      setOffer(prev => prev ? { ...prev, nftContract: nftAddress } : null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to select NFT');
    } finally {
      setSavingNft(false);
    }
  }

  async function handleTransfer() {
    if (!walletAddress || !id || !offer) return;
    setSending(true);
    setError('');
    try {
      if (!offer.nftContract) {
        throw new Error('No NFT selected. Please select an NFT first.');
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

      const tx = await tonConnectUI.sendTransaction({
        validUntil: Math.round(Date.now() / 1000) + 300,
        messages: [{
          address: nftAddress,
          amount: toNano('0.02').toString(),
          payload: body.toBoc().toString('base64'),
        }],
      });

      setTxHash(tx.boc);

      await fetch(`/api/offers/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'complete' }),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Transfer failed';
      if (msg.toLowerCase().includes('user rejected') || msg.toLowerCase().includes('user declined')) {
        setError('Transaction was cancelled in the wallet.');
      } else {
        setError(msg);
      }
    } finally {
      setSending(false);
    }
  }

  if (status === 'loading') {
    return (
      <div style={{ padding: 24, maxWidth: 480, margin: '0 auto', color: 'var(--foreground_secondary)', fontSize: 14 }}>
        Loading offer...
      </div>
    );
  }

  if (status === 'not-found') {
    return (
      <div style={{ padding: 24, maxWidth: 480, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>404</div>
        <div style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>Offer not found</div>
        <Link href="/offer/create" style={{ color: 'var(--accents_accent)', fontWeight: 600, textDecoration: 'none' }}>
          Create a new offer
        </Link>
      </div>
    );
  }

  if (status === 'completed') {
    return (
      <div style={{ padding: 24, maxWidth: 480, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>✓</div>
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Offer Completed</div>
        <div style={{ color: 'var(--foreground_secondary)', marginBottom: 24 }}>
          This offer has already been completed.
        </div>
      </div>
    );
  }

  const needsNftSelection = offer && !offer.nftContract && !selectedNft;

  return (
    <div style={{ padding: 16, maxWidth: 480, margin: '0 auto' }}>
      <Head><title>Offer Details</title></Head>

      <div style={{ background: 'var(--background_content)', borderRadius: 'var(--radius_buttons_medium)', padding: 20, boxShadow: 'var(--shadow)', marginTop: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>
          {needsNftSelection ? 'Select NFT' : 'NFT Offer'}
        </div>

        {nftImage && (
          <img
            src={nftImage}
            alt={nftName}
            style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 'var(--radius_buttons_medium)', marginBottom: 16 }}
            onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        )}

        {nftName && (
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{nftName}</div>
        )}

        {offer?.nftContract && (
          <p style={{ fontSize: 13, color: 'var(--foreground_secondary)', fontFamily: 'monospace', wordBreak: 'break-all', marginBottom: 16 }}>
            {offer.nftContract}
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
          <div style={styles.card}>
            <div style={{ marginBottom: 4 }}>Price</div>
            <div style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.2 }}>
              {offer?.price ?? '—'} <span style={{ fontSize: 14, fontWeight: 500 }}>TON</span>
            </div>
          </div>
          <div style={styles.card}>
            <div style={{ marginBottom: 4 }}>Buyer</div>
            <div style={{ fontSize: 15, fontWeight: 600, fontFamily: 'monospace' }}>
              {formatAddress(offer?.buyerWallet)}
            </div>
          </div>
        </div>

        {offer?.sellerUsername && (
          <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--foreground_secondary)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
            </svg>
            Seller: <span style={{ color: 'var(--foreground_primary)', fontWeight: 600 }}>{offer.sellerUsername}</span>
          </div>
        )}

        {needsNftSelection && (
          <>
            {!walletAddress && (
              <button
                onClick={() => tonConnectUI.openModal().catch(() => {})}
                style={styles.primaryBtn()}
              >
                Connect Wallet to Select NFT
              </button>
            )}

            {walletAddress && loadingNfts && (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--foreground_secondary)' }}>
                Loading your NFTs...
              </div>
            )}

            {walletAddress && !loadingNfts && nfts.length === 0 && (
              <div style={{ textAlign: 'center', padding: 20, color: 'var(--foreground_secondary)' }}>
                No NFTs found in your wallet.
              </div>
            )}

            {walletAddress && !loadingNfts && nfts.length > 0 && (
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
                  Select an NFT to sell:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {nfts.map(nft => (
                    <button
                      key={nft.address}
                      onClick={() => handleSelectNft(nft.address)}
                      disabled={savingNft}
                      style={{
                        padding: 10,
                        borderRadius: 'var(--radius_buttons_small)',
                        border: '2px solid var(--separator_common)',
                        background: 'var(--background_content)',
                        cursor: savingNft ? 'not-allowed' : 'pointer',
                        textAlign: 'left',
                        transition: 'border-color var(--transition_duration_fast)',
                      }}
                      onMouseOver={e => { if (!savingNft) e.currentTarget.style.borderColor = 'var(--accents_accent)'; }}
                      onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--separator_common)'; }}
                    >
                      {nft.image && (
                        <img
                          src={nft.image}
                          alt={nft.name}
                          style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 8, marginBottom: 8 }}
                          onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                      )}
                      <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {nft.name}
                      </div>
                      {nft.collectionName && (
                        <div style={{ fontSize: 11, color: 'var(--foreground_secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {nft.collectionName}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {!needsNftSelection && !walletAddress && (
          <button
            onClick={() => tonConnectUI.openModal().catch(() => {})}
            style={styles.primaryBtn()}
          >
            Connect Wallet
          </button>
        )}

        {!needsNftSelection && walletAddress && (
          <button
            onClick={handleTransfer}
            disabled={sending}
            style={styles.primaryBtn(sending)}
          >
            {sending ? 'Sending NFT...' : 'Transfer NFT to Buyer'}
          </button>
        )}

        {error && <div style={styles.errorBox}>{error}</div>}

        {txHash && (
          <div style={{
            padding: 14,
            borderRadius: 'var(--radius_buttons_small)',
            background: 'var(--dynamic_green_alpha_12)',
            color: 'var(--dynamic_green)',
            fontSize: 13,
            marginTop: 16,
            wordBreak: 'break-all',
            lineHeight: 1.4,
          }}>
            ✓ NFT transferred successfully
            <div style={{ fontSize: 12, marginTop: 4, opacity: 0.7, fontFamily: 'monospace' }}>
              {txHash.slice(0, 32)}...
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
