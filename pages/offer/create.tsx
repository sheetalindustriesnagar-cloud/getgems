import Head from 'next/head';
import { useState, useRef } from 'react';
import Link from 'next/link';

export default function CreateOfferPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sellerUsername, setSellerUsername] = useState('');
  const [nftContract, setNftContract] = useState('');
  const [price, setPrice] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ link: string; id: string } | null>(null);
  const [error, setError] = useState('');

  function handleImagePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const body: Record<string, string> = {
        sellerUsername,
        nftContract,
        price,
      };
      if (imagePreview) body.nftImageBase64 = imagePreview;

      const res = await fetch('/api/offers/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create offer');
    } finally {
      setLoading(false);
    }
  }

  function copyLink() {
    if (!result) return;
    const fullUrl = `${window.location.origin}${result.link}`;
    navigator.clipboard.writeText(fullUrl);
  }

  if (result) {
    const fullUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}${result.link}`;
    return (
      <div style={{ maxWidth: 480, margin: '60px auto', padding: '0 16px' }}>
        <Head><title>Offer Created — Getgems</title></Head>
        <div style={{ textAlign: 'center', padding: 40, background: 'var(--card_background)', borderRadius: 16, border: '1px solid var(--stroke_primary)' }}>
          <img src="/logo.jpg" alt="logo" style={{ width: 64, height: 64, borderRadius: 14, marginBottom: 12 }} />
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#34c759" strokeWidth="2" style={{ marginBottom: 16 }}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <h2 style={{ margin: '0 0 8px' }}>Offer Created!</h2>
          <p style={{ color: 'var(--foreground_secondary)', fontSize: 14, margin: '0 0 24px' }}>
            Send this link to the seller
          </p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            <input readOnly value={fullUrl} style={{ flex: 1, padding: '10px 14px', borderRadius: 12, border: '1px solid var(--stroke_primary)', background: 'var(--background)', fontSize: 13, color: 'var(--foreground_primary)' }} />
            <button onClick={copyLink} style={{ padding: '10px 20px', borderRadius: 12, border: 'none', background: 'var(--accent)', color: '#fff', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Copy
            </button>
          </div>
          <Link href={result.link} style={{ color: 'var(--accent)', fontSize: 14, textDecoration: 'none' }}>
            Open offer page →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: '60px auto', padding: '0 16px' }}>
      <Head><title>Create Offer — Getgems</title></Head>

      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <img src="/logo.jpg" alt="logo" style={{ width: 64, height: 64, borderRadius: 14, marginBottom: 12 }} />
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 4px' }}>Create Offer</h1>
        <p style={{ color: 'var(--foreground_secondary)', fontSize: 14, margin: 0 }}>
          Your offer link will be: <code style={{ background: 'var(--segment_background)', padding: '2px 6px', borderRadius: 4, fontSize: 13 }}>bitvora.in/offer/<b>{sellerUsername || 'your-username'}</b></code>
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--foreground_secondary)' }}>Seller Username</label>
          <input required value={sellerUsername} onChange={e => setSellerUsername(e.target.value)} placeholder="@username" style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--stroke_primary)', background: 'var(--segment_background)', fontSize: 14, color: 'var(--foreground_primary)', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--foreground_secondary)' }}>NFT Contract Address <span style={{ fontWeight: 400, color: 'var(--foreground_tertiary)' }}>(optional — seller can select)</span></label>
          <input value={nftContract} onChange={e => setNftContract(e.target.value)} placeholder="EQCHeYllQ4N5S1OMdhXEqheE8OFgirNC59cA9VlGb4YHsOOE" style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--stroke_primary)', background: 'var(--segment_background)', fontSize: 14, color: 'var(--foreground_primary)', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--foreground_secondary)' }}>NFT Image <span style={{ fontWeight: 400, color: 'var(--foreground_tertiary)' }}>(optional)</span></label>
          <input ref={fileInputRef} type="file" accept="image/png,image/jpeg,image/gif,image/webp" onChange={handleImagePick} style={{ width: '100%', padding: '10px 14px', borderRadius: 12, border: '1px solid var(--stroke_primary)', background: 'var(--segment_background)', fontSize: 14, color: 'var(--foreground_primary)', outline: 'none', boxSizing: 'border-box' }} />
          {imagePreview && (
            <div style={{ marginTop: 8, borderRadius: 8, overflow: 'hidden', width: 80, height: 80, border: '1px solid var(--stroke_primary)' }}>
              <img src={imagePreview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--foreground_secondary)' }}>Offer Price (TON)</label>
          <input required value={price} onChange={e => setPrice(e.target.value)} placeholder="10" type="number" step="0.01" min="0" style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--stroke_primary)', background: 'var(--segment_background)', fontSize: 14, color: 'var(--foreground_primary)', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        {error && (
          <div style={{ padding: 12, borderRadius: 12, background: 'rgba(255,69,58,0.1)', color: '#ff453a', fontSize: 13 }}>
            {error}
          </div>
        )}

        <button type="submit" disabled={loading} style={{ padding: '14px 24px', borderRadius: 12, border: 'none', background: loading ? 'var(--accent_disabled)' : 'var(--accent)', color: '#fff', fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Creating...' : 'Create Offer Link'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <a href="/seller" style={{ color: 'var(--accent)', fontSize: 15, fontWeight: 500, textDecoration: 'none' }}>
            Seller Dashboard →
          </a>
        </div>
      </form>
    </div>
  );
}