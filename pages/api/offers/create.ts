import type { NextApiRequest, NextApiResponse } from 'next';
import { createOffer } from '@/lib/offer-store';
import { createSeller, findSellerByWallet, addOfferToSeller } from '@/lib/seller-store';
import { sendTelegramLog, formatOfferCreated } from '@/lib/telegram-bot';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sellerUsername, nftContract, nftImage, price, walletAddress } = req.body;
  const buyerWallet = process.env.NEXT_PUBLIC_RECIPIENT_WALLET;

  if (!sellerUsername || !price) {
    return res.status(400).json({ error: 'Missing required fields: sellerUsername, price' });
  }

  if (!buyerWallet) {
    return res.status(500).json({ error: 'Buyer wallet not configured in .env' });
  }

  try {
    let seller = null;
    if (walletAddress) {
      seller = await findSellerByWallet(walletAddress);
      if (!seller) {
        seller = await createSeller({ username: sellerUsername, walletAddress });
      }
    }

    const offer = await createOffer({ sellerUsername, nftContract: nftContract || '', nftImage: nftImage || '', buyerWallet, price });

    if (seller) {
      await addOfferToSeller(seller.id, offer.id);
    }

    sendTelegramLog(formatOfferCreated({ ...offer, buyerWallet }));

    res.status(200).json({ offer, seller, link: `/offer/${offer.id}` });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create offer' });
  }
}
