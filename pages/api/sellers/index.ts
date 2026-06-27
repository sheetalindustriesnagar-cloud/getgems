import type { NextApiRequest, NextApiResponse } from 'next';
import { getSeller, getAllSellers, findSellerByWallet } from '@/lib/seller-store';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { wallet, id } = req.query;

  try {
    if (typeof wallet === 'string') {
      const seller = await findSellerByWallet(wallet);
      return res.status(200).json({ seller });
    }

    if (typeof id === 'string') {
      const seller = await getSeller(id);
      return res.status(200).json({ seller });
    }

    const sellers = await getAllSellers();
    return res.status(200).json({ sellers });
  } catch (err) {
    return res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to fetch sellers' });
  }
}