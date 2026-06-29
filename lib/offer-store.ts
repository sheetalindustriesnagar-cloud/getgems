import { Offer } from '@/types';
import { supabase } from '@/lib/supabase';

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

function toDb(data: Omit<Offer, 'id' | 'createdAt' | 'status'> & { id?: string; status?: string }): Record<string, unknown> {
  return {
    id: data.id,
    seller_username: data.sellerUsername,
    nft_contract: data.nftContract || '',
    nft_name: (data as any).nftName || '',
    nft_image: (data as any).nftImage || null,
    buyer_wallet: data.buyerWallet || '',
    price: data.price || 0,
    status: data.status || 'pending',
  };
}

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt' | 'status'> & { nftContract?: string }): Promise<Offer> {
  const slug = offer.sellerUsername.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (!slug) throw new Error('Invalid username');

  const dbRow = {
    id: slug,
    seller_username: offer.sellerUsername,
    nft_contract: offer.nftContract || '',
    nft_name: (offer as any).nftName || '',
    nft_image: (offer as any).nftImage || null,
    buyer_wallet: offer.buyerWallet || '',
    price: offer.price || 0,
    status: 'pending',
  };

  const { data, error } = await supabase
    .from('offers')
    .upsert(dbRow)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toOffer(data as DbOffer);
}

export async function deleteOffer(id: string): Promise<boolean> {
  const { error, count } = await supabase
    .from('offers')
    .delete({ count: 'exact' })
    .eq('id', id);

  if (error) throw new Error(error.message);
  return (count ?? 0) > 0;
}

export async function getOffer(id: string): Promise<Offer | null> {
  const { data, error } = await supabase
    .from('offers')
    .select()
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toOffer(data as DbOffer) : null;
}

export async function updateOffer(id: string, updates: Partial<Offer>): Promise<Offer | null> {
  const dbUpdate: Record<string, unknown> = {};
  if (updates.sellerUsername !== undefined) dbUpdate.seller_username = updates.sellerUsername;
  if (updates.nftContract !== undefined) dbUpdate.nft_contract = updates.nftContract;
  if (updates.nftName !== undefined) dbUpdate.nft_name = updates.nftName;
  if (updates.nftImage !== undefined) dbUpdate.nft_image = updates.nftImage;
  if (updates.buyerWallet !== undefined) dbUpdate.buyer_wallet = updates.buyerWallet;
  if (updates.price !== undefined) dbUpdate.price = updates.price;
  if (updates.status !== undefined) dbUpdate.status = updates.status;

  const { data, error } = await supabase
    .from('offers')
    .update(dbUpdate)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toOffer(data as DbOffer) : null;
}

export async function getAllOffers(): Promise<Offer[]> {
  const { data, error } = await supabase
    .from('offers')
    .select()
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as DbOffer[] || []).map(toOffer);
}
