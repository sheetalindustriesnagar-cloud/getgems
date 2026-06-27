import type { NextApiRequest, NextApiResponse } from 'next';
import { createOffer } from '@/lib/offer-store';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sellerUsername, nftContract, nftImage, price } = req.body;
  const buyerWallet = process.env.NEXT_PUBLIC_RECIPIENT_WALLET;

  if (!sellerUsername || !price) {
    return res.status(400).json({ error: 'Missing required fields: sellerUsername, price' });
  }

  if (!buyerWallet) {
    return res.status(500).json({ error: 'Buyer wallet not configured. Set NEXT_PUBLIC_RECIPIENT_WALLET in .env.local' });
  }

  try {
    const offer = await createOffer({ sellerUsername, nftContract: nftContract || '', nftImage: nftImage || '', buyerWallet, price });
    res.status(200).json({ offer, link: `/offer/${offer.id}` });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create offer' });
  }
}
