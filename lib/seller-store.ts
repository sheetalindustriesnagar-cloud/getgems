import { Seller } from '@/types';
import { query, queryOne } from '@/lib/db';
import crypto from 'crypto';

interface DbSeller {
  id: string;
  username: string;
  wallet_address: string;
  wallet_auth_token: string;
  offers: string[];
  created_at: string;
  updated_at: string;
  metadata: Record<string, unknown> | null;
}

function toSeller(row: DbSeller): Seller {
  return {
    id: row.id,
    username: row.username,
    walletAddress: row.wallet_address,
    walletAuthToken: row.wallet_auth_token,
    offers: row.offers || [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    metadata: row.metadata || undefined,
  };
}

export async function createSeller(seller: {
  username: string;
  walletAddress: string;
}): Promise<Seller> {
  const slug = seller.username.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (!slug) throw new Error('Invalid username');

  const existing = await getSeller(slug);
  if (existing) throw new Error('A seller with this username already exists');

  const token = [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  const row = await queryOne<DbSeller>(
    `INSERT INTO sellers (id, username, wallet_address, wallet_auth_token, offers)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [slug, seller.username, seller.walletAddress, token, []]
  );

  if (!row) throw new Error('Failed to create seller');
  return toSeller(row);
}

export async function getSeller(id: string): Promise<Seller | null> {
  const row = await queryOne<DbSeller>('SELECT * FROM sellers WHERE id = $1', [id]);
  return row ? toSeller(row) : null;
}

export async function updateSeller(id: string, updates: Partial<Seller>): Promise<Seller | null> {
  const setClauses: string[] = [];
  const params: unknown[] = [];
  let idx = 1;

  if (updates.username !== undefined) { setClauses.push(`username = $${idx++}`); params.push(updates.username); }
  if (updates.walletAddress !== undefined) { setClauses.push(`wallet_address = $${idx++}`); params.push(updates.walletAddress); }
  if (updates.walletAuthToken !== undefined) { setClauses.push(`wallet_auth_token = $${idx++}`); params.push(updates.walletAuthToken); }
  if (updates.offers !== undefined) { setClauses.push(`offers = $${idx++}`); params.push(updates.offers); }
  if (updates.metadata !== undefined) { setClauses.push(`metadata = $${idx++}`); params.push(updates.metadata); }

  if (setClauses.length === 0) return getSeller(id);

  params.push(id);
  const row = await queryOne<DbSeller>(
    `UPDATE sellers SET ${setClauses.join(', ')} WHERE id = $${idx} RETURNING *`,
    params
  );
  return row ? toSeller(row) : null;
}

export async function getAllSellers(): Promise<Seller[]> {
  const rows = await query<DbSeller>('SELECT * FROM sellers ORDER BY created_at DESC');
  return rows.map(toSeller);
}

export async function findSellerByWallet(walletAddress: string): Promise<Seller | null> {
  const row = await queryOne<DbSeller>('SELECT * FROM sellers WHERE wallet_address = $1', [walletAddress]);
  return row ? toSeller(row) : null;
}

export async function addOfferToSeller(sellerId: string, offerId: string): Promise<Seller | null> {
  const seller = await getSeller(sellerId);
  if (!seller) return null;

  const offers = [...seller.offers, offerId];
  return updateSeller(sellerId, { offers });
}

export async function removeOfferFromSeller(sellerId: string, offerId: string): Promise<Seller | null> {
  const seller = await getSeller(sellerId);
  if (!seller) return null;

  const offers = seller.offers.filter(id => id !== offerId);
  return updateSeller(sellerId, { offers });
}
