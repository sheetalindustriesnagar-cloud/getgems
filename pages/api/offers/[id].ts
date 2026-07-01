import type { NextApiRequest, NextApiResponse } from 'next';
import { getOffer, updateOffer } from '@/lib/offer-store';
import { getNftOwner, getNftMetadata } from '@/lib/ton-client';
import { sendTelegramLog, formatOfferCompleted } from '@/lib/telegram-bot';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid offer ID' });
  }

  const offer = await getOffer(id);
  if (!offer) {
    return res.status(404).json({ error: 'Offer not found' });
  }

  if (req.method === 'GET') {
    let nftName = offer.nftName;
    let nftImage = offer.nftImage;
    let currentOwner: string | null = null;

    if (offer.status === 'pending' && offer.nftContract) {
      try {
        const metadata = await getNftMetadata(offer.nftContract);
        if (metadata) {
          // Only override stored name if on-chain gave us a real name
          if (metadata.name && metadata.name !== 'Unknown NFT') {
            nftName = metadata.name;
          }
          if (metadata.image) {
            nftImage = metadata.image;
          }
          currentOwner = metadata.owner;
        }
      } catch (e) {
        console.error('[verify] GET metadata error:', e);
      }
      // Fallback: always try direct owner lookup
      if (!currentOwner) {
        try { currentOwner = await getNftOwner(offer.nftContract); } catch {}
      }
    }

    return res.status(200).json({ offer: { ...offer, nftName, nftImage }, currentOwner });
  }

  if (req.method === 'POST') {
    if (offer.status !== 'pending') {
      return res.status(400).json({ error: 'This offer has already been completed' });
    }

    const { action } = req.body;

    if (action === 'select-nft') {
      const { nftContract } = req.body;
      if (!nftContract) {
        return res.status(400).json({ error: 'nftContract required' });
      }
      await updateOffer(id, { nftContract });
      return res.status(200).json({ success: true });
    }

    if (!offer.nftContract) {
      return res.status(400).json({ error: 'No NFT selected yet' });
    }

    if (action === 'verify') {
      const { walletAddress } = req.body;
      if (!walletAddress) {
        return res.status(400).json({ error: 'walletAddress required' });
      }

      let currentOwner: string | null = null;
      try {
        currentOwner = await getNftOwner(offer.nftContract);
      } catch (e) {
        const msg = e instanceof Error ? e.message : 'Unknown error';
        return res.status(400).json({ error: 'NFT ownership verification failed: ' + msg });
      }

      if (!currentOwner) {
        return res.status(400).json({ error: 'NFT ownership verification failed - could not fetch owner' });
      }

      const sellerMatch = currentOwner.toLowerCase() === walletAddress.toLowerCase();
      return res.status(200).json({ isOwner: sellerMatch, currentOwner });
    }

    if (action === 'complete') {
      await updateOffer(id, { status: 'completed' });
      sendTelegramLog(formatOfferCompleted({
        id: offer.id,
        sellerUsername: offer.sellerUsername,
        nftContract: offer.nftContract,
        price: offer.price,
      }));
      return res.status(200).json({ success: true });
    }

    return res.status(400).json({ error: 'Unknown action' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
