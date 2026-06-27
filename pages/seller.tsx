import Head from 'next/head';
import { useTonAddress, useTonConnectUI } from '@tonconnect/ui-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Seller } from '@/types';

export default function SellerPage() {
  const [tonConnectUI] = useTonConnectUI();
  const walletAddress = useTonAddress();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!walletAddress) {
      setSeller(null);
      return;
    }
    setLoading(true);
    setError('');
    fetch(`/api/sellers?wallet=${walletAddress}`)
      .then(r => r.json())
      .then(data => {
        if (data.seller) setSeller(data.seller);
        else setSeller(null);
      })
      .catch(() => setError('Failed to load seller data'))
      .finally(() => setLoading(false));
  }, [walletAddress]);

  async function handleRegister() {
    if (!walletAddress) return;
    setLoading(true);
    setError('');
    try {
      const username = `user_${walletAddress.slice(0, 8).toLowerCase()}`;
      const res = await fetch('/api/sellers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, walletAddress }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSeller(data.seller);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '60px auto', padding: '0 16px' }}>
      <Head><title>Seller Dashboard — Getgems</title></Head>

      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Seller Dashboard</h1>
        <p style={{ color: 'var(--foreground_secondary)', fontSize: 14, margin: 0 }}>
          Manage your offers and wallet
        </p>
      </div>

      {!walletAddress && (
        <div style={{ padding: 24, borderRadius: 16, background: 'var(--segment_background)', textAlign: 'center' }}>
          <div style={{ fontSize: 14, color: 'var(--foreground_secondary)', marginBottom: 16 }}>
            Connect your TON wallet to view your seller profile
          </div>
          <button onClick={() => tonConnectUI.openModal().catch(() => {})} style={{ padding: '12px 24px', borderRadius: 12, border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            Connect Wallet
          </button>
        </div>
      )}

      {walletAddress && loading && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--foreground_secondary)' }}>
          Loading...
        </div>
      )}

      {walletAddress && !loading && !seller && (
        <div style={{ padding: 24, borderRadius: 16, background: 'var(--segment_background)', textAlign: 'center' }}>
          <div style={{ fontSize: 14, color: 'var(--foreground_secondary)', marginBottom: 16 }}>
            Wallet connected but not registered as a seller yet.
          </div>
          <button onClick={handleRegister} style={{ padding: '12px 24px', borderRadius: 12, border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            Register as Seller
          </button>
          {error && (
            <div style={{ marginTop: 12, padding: 10, borderRadius: 8, background: 'rgba(255,69,58,0.1)', color: '#ff453a', fontSize: 13 }}>
              {error}
            </div>
          )}
        </div>
      )}

      {walletAddress && seller && (
        <div>
          <div style={{ padding: 20, borderRadius: 16, background: 'var(--segment_background)', marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--foreground_tertiary)', marginBottom: 4 }}>USERNAME</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>{seller.username}</div>

            <div style={{ fontSize: 12, color: 'var(--foreground_tertiary)', marginBottom: 4 }}>WALLET</div>
            <div style={{ fontSize: 13, fontFamily: 'monospace', wordBreak: 'break-all', color: 'var(--foreground_secondary)', marginBottom: 16 }}>
              {seller.walletAddress}
            </div>

            <div style={{ fontSize: 12, color: 'var(--foreground_tertiary)', marginBottom: 4 }}>AUTH TOKEN</div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--foreground_tertiary)', wordBreak: 'break-all' }}>
              {seller.walletAuthToken.slice(0, 16)}...
            </div>
          </div>

          <div style={{ padding: 20, borderRadius: 16, background: 'var(--segment_background)' }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>
              Your Offers ({seller.offers.length})
            </div>
            {seller.offers.length === 0 && (
              <div style={{ fontSize: 13, color: 'var(--foreground_tertiary)', textAlign: 'center', padding: 20 }}>
                No offers yet.
                <br />
                <Link href="/offer/create" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
                  Create your first offer →
                </Link>
              </div>
            )}
            {seller.offers.map(offerId => (
              <div key={offerId} style={{ padding: '10px 0', borderBottom: '1px solid var(--stroke_primary)' }}>
                <Link href={`/offer/${offerId}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: 14 }}>
                  /offer/{offerId}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}