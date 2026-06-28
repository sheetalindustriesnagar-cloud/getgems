import { Seller } from '@/types';
import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = process.env.SELLER_STORE_FILE || path.join(process.cwd(), 'data', 'sellers.json');

let loaded = false;
let store = new Map<string, Seller>();
let writePending = false;

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const arr: Seller[] = JSON.parse(raw);
    store = new Map(arr.map(s => [s.id, s]));
  } catch {
    store = new Map();
  }
}

async function save() {
  if (writePending) return;
  writePending = true;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(Array.from(store.values()), null, 2), 'utf-8');
  } finally {
    writePending = false;
  }
}

export async function createSeller(seller: {
  username: string;
  walletAddress: string;
}): Promise<Seller> {
  await load();
  const slug = seller.username.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (!slug) throw new Error('Invalid username');
  if (store.has(slug)) throw new Error('A seller with this username already exists');

  const token = [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  const newSeller: Seller = {
    id: slug,
    username: seller.username,
    walletAddress: seller.walletAddress,
    walletAuthToken: token,
    offers: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  store.set(slug, newSeller);
  await save();
  return newSeller;
}

export async function getSeller(id: string): Promise<Seller | null> {
  await load();
  return store.get(id) ?? null;
}

export async function updateSeller(id: string, updates: Partial<Seller>): Promise<Seller | null> {
  await load();
  const seller = store.get(id);
  if (!seller) return null;
  const updated = { ...seller, ...updates, updatedAt: new Date().toISOString() };
  store.set(id, updated);
  await save();
  return updated;
}

export async function getAllSellers(): Promise<Seller[]> {
  await load();
  return Array.from(store.values());
}

export async function findSellerByWallet(walletAddress: string): Promise<Seller | null> {
  await load();
  for (const seller of store.values()) {
    if (seller.walletAddress.toLowerCase() === walletAddress.toLowerCase()) {
      return seller;
    }
  }
  return null;
}

export async function addOfferToSeller(sellerId: string, offerId: string): Promise<Seller | null> {
  return updateSeller(sellerId, {
    offers: [...(store.get(sellerId)?.offers ?? []), offerId],
  });
}

export async function removeOfferFromSeller(sellerId: string, offerId: string): Promise<Seller | null> {
  const seller = store.get(sellerId);
  if (!seller) return null;
  return updateSeller(sellerId, {
    offers: seller.offers.filter(id => id !== offerId),
  });
}