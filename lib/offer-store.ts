import { Offer } from '@/types';
import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = process.env.OFFER_STORE_FILE || path.join(process.cwd(), 'data', 'offers.json');

let loaded = false;
let store = new Map<string, Offer>();
let writePending = false;

async function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const arr: Offer[] = JSON.parse(raw);
    store = new Map(arr.map(o => [o.id, o]));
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

export async function createOffer(offer: Omit<Offer, 'id' | 'createdAt' | 'status'> & { nftContract?: string }): Promise<Offer> {
  await load();
  const slug = offer.sellerUsername.toLowerCase().replace(/[^a-z0-9_-]/g, '');
  if (!slug) throw new Error('Invalid username');
  const newOffer: Offer = {
    ...offer,
    id: slug,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  store.set(slug, newOffer);
  await save();
  return newOffer;
}

export async function deleteOffer(id: string): Promise<boolean> {
  await load();
  const existed = store.has(id);
  store.delete(id);
  if (existed) await save();
  return existed;
}

export async function getOffer(id: string): Promise<Offer | null> {
  await load();
  return store.get(id) ?? null;
}

export async function updateOffer(id: string, updates: Partial<Offer>): Promise<Offer | null> {
  await load();
  const offer = store.get(id);
  if (!offer) return null;
  const updated = { ...offer, ...updates };
  store.set(id, updated);
  await save();
  return updated;
}

export async function getAllOffers(): Promise<Offer[]> {
  await load();
  return Array.from(store.values());
}
