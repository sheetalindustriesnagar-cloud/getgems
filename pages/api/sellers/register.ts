import type { NextApiRequest, NextApiResponse } from 'next';
import { createSeller, findSellerByWallet } from '@/lib/seller-store';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, walletAddress } = req.body;

  if (!username || !walletAddress) {
    return res.status(400).json({ error: 'Missing required fields: username, walletAddress' });
  }

  try {
    const existing = await findSellerByWallet(walletAddress);
    if (existing) {
      return res.status(409).json({ error: 'Wallet already registered', seller: existing });
    }

    const seller = await createSeller({ username, walletAddress });
    return res.status(201).json({ seller });
  } catch (err) {
    return res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to register seller' });
  }
}