import { Offer } from '@/types';
import { supabase } from './supabase';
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

  const { data, error } = await supabase
    .from('offers')
    .insert({
      id,
      seller_username: offer.sellerUsername,
      nft_contract: offer.nftContract || '',
      nft_name: (offer as any).nftName || '',
      nft_image: (offer as any).nftImage || null,
      buyer_wallet: offer.buyerWallet || '',
      price: offer.price || 0,
      status: 'pending',
    })
    .select()
    .single();

  if (error) throw new Error(`Failed to create offer: ${error.message}`);
  return toOffer(data as DbOffer);
}

export async function deleteOffer(id: string): Promise<boolean> {
  const { error } = await supabase.from('offers').delete().eq('id', id);
  return !error;
}

export async function getOffer(id: string): Promise<Offer | null> {
  const { data, error } = await supabase
    .from('offers')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return null;
  return toOffer(data as DbOffer);
}

export async function updateOffer(id: string, updates: Partial<Offer>): Promise<Offer | null> {
  const dbUpdates: Record<string, unknown> = {};

  if (updates.sellerUsername !== undefined) dbUpdates.seller_username = updates.sellerUsername;
  if (updates.nftContract !== undefined) dbUpdates.nft_contract = updates.nftContract;
  if (updates.nftName !== undefined) dbUpdates.nft_name = updates.nftName;
  if (updates.nftImage !== undefined) dbUpdates.nft_image = updates.nftImage;
  if (updates.buyerWallet !== undefined) dbUpdates.buyer_wallet = updates.buyerWallet;
  if (updates.price !== undefined) dbUpdates.price = updates.price;
  if (updates.status !== undefined) dbUpdates.status = updates.status;

  if (Object.keys(dbUpdates).length === 0) return getOffer(id);

  const { data, error } = await supabase
    .from('offers')
    .update(dbUpdates)
    .eq('id', id)
    .select()
    .single();

  if (error || !data) return null;
  return toOffer(data as DbOffer);
}

export async function getAllOffers(): Promise<Offer[]> {
  const { data, error } = await supabase
    .from('offers')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return [];
  return (data as DbOffer[]).map(toOffer);
}
