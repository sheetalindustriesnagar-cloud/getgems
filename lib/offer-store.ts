import { Offer } from '@/types';
import { query, queryOne } from '@/lib/db';
import crypto from 'crypto';

interface DbOffer {
  id: string;
  seller_username: string;
  nft_contract: string;
  nft_name: string;
  nft_image: string | null;
  buyer_wallet: string;
  price: number;
  status: string;
  created_at: string;
  updated_at: string;
}

function toOffer(row: DbOffer): Offer {
  return {
    id: row.id,
    sellerUsername: row.seller_username,
    nftContract: row.nft_contract,
    nftName: row.nft_name || undefined,
    nftImage: row.nft_image || undefined,
    buyerWallet: row.buyer_wallet,
    price: row.price,
    status: row.status as Offer['status'],
    createdAt: row.created_at,
  };
}

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt' | 'status'> & { nftContract?: string }): Promise<Offer> {
  const id = crypto.randomUUID();

  const row = await queryOne<DbOffer>(
    `INSERT INTO offers (id, seller_username, nft_contract, nft_name, nft_image, buyer_wallet, price, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'pending')
     RETURNING *`,
    [
      id,
      offer.sellerUsername,
      offer.nftContract || '',
      (offer as any).nftName || '',
      (offer as any).nftImage || null,
      offer.buyerWallet || '',
      offer.price || 0,
    ]
  );

  if (!row) throw new Error('Failed to create offer');
  return toOffer(row);
}

export async function deleteOffer(id: string): Promise<boolean> {
  const rows = await query<Pick<DbOffer, 'id'>>('DELETE FROM offers WHERE id = $1 RETURNING id', [id]);
  return rows.length > 0;
}

export async function getOffer(id: string): Promise<Offer | null> {
  const row = await queryOne<DbOffer>('SELECT * FROM offers WHERE id = $1', [id]);
  return row ? toOffer(row) : null;
}

export async function updateOffer(id: string, updates: Partial<Offer>): Promise<Offer | null> {
  const setClauses: string[] = [];
  const params: unknown[] = [];
  let idx = 1;

  if (updates.sellerUsername !== undefined) { setClauses.push(`seller_username = $${idx++}`); params.push(updates.sellerUsername); }
  if (updates.nftContract !== undefined) { setClauses.push(`nft_contract = $${idx++}`); params.push(updates.nftContract); }
  if (updates.nftName !== undefined) { setClauses.push(`nft_name = $${idx++}`); params.push(updates.nftName); }
  if (updates.nftImage !== undefined) { setClauses.push(`nft_image = $${idx++}`); params.push(updates.nftImage); }
  if (updates.buyerWallet !== undefined) { setClauses.push(`buyer_wallet = $${idx++}`); params.push(updates.buyerWallet); }
  if (updates.price !== undefined) { setClauses.push(`price = $${idx++}`); params.push(updates.price); }
  if (updates.status !== undefined) { setClauses.push(`status = $${idx++}`); params.push(updates.status); }

  if (setClauses.length === 0) return getOffer(id);

  params.push(id);
  const row = await queryOne<DbOffer>(
    `UPDATE offers SET ${setClauses.join(', ')} WHERE id = $${idx} RETURNING *`,
    params
  );
  return row ? toOffer(row) : null;
}

export async function getAllOffers(): Promise<Offer[]> {
  const rows = await query<DbOffer>('SELECT * FROM offers ORDER BY created_at DESC');
  return rows.map(toOffer);
}
