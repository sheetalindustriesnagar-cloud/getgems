import { Seller } from '@/types';
import { supabase } from '@/lib/supabase';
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

  const { data, error } = await supabase
    .from('sellers')
    .insert({
      id: slug,
      username: seller.username,
      wallet_address: seller.walletAddress,
      wallet_auth_token: token,
      offers: [],
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toSeller(data as DbSeller);
}

export async function getSeller(id: string): Promise<Seller | null> {
  const { data, error } = await supabase
    .from('sellers')
    .select()
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toSeller(data as DbSeller) : null;
}

export async function updateSeller(id: string, updates: Partial<Seller>): Promise<Seller | null> {
  const dbUpdate: Record<string, unknown> = {};
  if (updates.username !== undefined) dbUpdate.username = updates.username;
  if (updates.walletAddress !== undefined) dbUpdate.wallet_address = updates.walletAddress;
  if (updates.walletAuthToken !== undefined) dbUpdate.wallet_auth_token = updates.walletAuthToken;
  if (updates.offers !== undefined) dbUpdate.offers = updates.offers;
  if (updates.metadata !== undefined) dbUpdate.metadata = updates.metadata;

  const { data, error } = await supabase
    .from('sellers')
    .update(dbUpdate)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toSeller(data as DbSeller) : null;
}

export async function getAllSellers(): Promise<Seller[]> {
  const { data, error } = await supabase
    .from('sellers')
    .select()
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as DbSeller[] || []).map(toSeller);
}

export async function findSellerByWallet(walletAddress: string): Promise<Seller | null> {
  const { data, error } = await supabase
    .from('sellers')
    .select()
    .eq('wallet_address', walletAddress)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? toSeller(data as DbSeller) : null;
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
