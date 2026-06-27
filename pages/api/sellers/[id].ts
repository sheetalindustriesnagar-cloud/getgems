import type { NextApiRequest, NextApiResponse } from 'next';
import { getSeller, updateSeller } from '@/lib/seller-store';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid seller ID' });
  }

  const seller = await getSeller(id);
  if (!seller) {
    return res.status(404).json({ error: 'Seller not found' });
  }

  if (req.method === 'GET') {
    return res.status(200).json({ seller });
  }

  if (req.method === 'POST') {
    const { walletAddress, walletAuthToken, metadata } = req.body;

    const updates: Record<string, unknown> = {};
    if (walletAddress) updates.walletAddress = walletAddress;
    if (walletAuthToken) updates.walletAuthToken = walletAuthToken;
    if (metadata) updates.metadata = metadata;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updated = await updateSeller(id, updates as Partial<import('@/types').Seller>);
    return res.status(200).json({ seller: updated });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}