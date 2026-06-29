import type { NextApiRequest, NextApiResponse } from 'next';
import { createOffer } from '@/lib/offer-store';
import { saveBase64Image } from '@/lib/file-store';
import { sendTelegramLog, formatOfferCreated } from '@/lib/telegram-bot';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sellerUsername, nftContract, nftImageBase64, price } = req.body;
  const buyerWallet = process.env.NEXT_PUBLIC_RECIPIENT_WALLET;

  if (!sellerUsername || !price) {
    return res.status(400).json({ error: 'Missing required fields: sellerUsername, price' });
  }

  if (!buyerWallet) {
    return res.status(500).json({ error: 'Buyer wallet not configured in .env' });
  }

  try {
    let nftImage = '';

    if (nftImageBase64) {
      nftImage = await saveBase64Image(nftImageBase64);
    }

    const offer = await createOffer({
      sellerUsername,
      nftContract: nftContract || '',
      nftImage,
      buyerWallet,
      price,
    });

    sendTelegramLog(formatOfferCreated({ ...offer, buyerWallet }));

    res.status(200).json({ offer, link: `/offer/${offer.id}` });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to create offer' });
  }
}