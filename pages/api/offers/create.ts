import type { NextApiRequest, NextApiResponse } from 'next';
import { createOffer, getOffer } from '@/lib/offer-store';
import { saveBase64Image, deleteUpload } from '@/lib/file-store';
import { removeOfferFromSeller } from '@/lib/seller-store';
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
    const slug = sellerUsername.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const existing = await getOffer(slug);

    if (existing) {
      if (existing.nftImage) await deleteUpload(existing.nftImage);
      await removeOfferFromSeller(slug, slug);
    }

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