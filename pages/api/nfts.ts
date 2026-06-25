import type { NextApiRequest, NextApiResponse } from 'next';
import { getNftsByOwner } from '@/lib/ton-client';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { owner } = req.query;

  if (!owner || typeof owner !== 'string') {
    return res.status(400).json({ error: 'owner query param required' });
  }

  const items = await getNftsByOwner(owner);
  res.status(200).json({ items });
}
