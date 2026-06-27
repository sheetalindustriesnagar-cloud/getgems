const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = () => process.env.TELEGRAM_CHAT_ID;

function isConfigured(): boolean {
  return !!(BOT_TOKEN() && CHAT_ID());
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function sendTelegramLog(message: string): Promise<boolean> {
  if (!isConfigured()) return false;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN()}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID(),
          text: message,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }
    );
    return res.ok;
  } catch {
    console.error('[telegram] Failed to send message');
    return false;
  }
}

export function formatOfferCreated(offer: {
  id: string;
  sellerUsername: string;
  nftContract?: string;
  nftImage?: string;
  price: number;
  buyerWallet?: string;
}): string {
  const lines = [
    `<b>🆕 OFFER CREATED</b>`,
    ``,
    `<b>ID:</b> <code>${escapeHtml(offer.id)}</code>`,
    `<b>Seller:</b> ${escapeHtml(offer.sellerUsername)}`,
    `<b>Price:</b> ${offer.price} TON`,
  ];
  if (offer.nftContract) {
    lines.push(`<b>NFT:</b> <code>${escapeHtml(offer.nftContract)}</code>`);
  }
  if (offer.buyerWallet) {
    lines.push(`<b>Buyer:</b> <code>${escapeHtml(offer.buyerWallet.slice(0, 6))}...${escapeHtml(offer.buyerWallet.slice(-4))}</code>`);
  }
  lines.push(``, `<a href="${getBaseUrl()}/offer/${escapeHtml(offer.id)}">Open offer →</a>`);
  return lines.join('\n');
}

export function formatOfferCompleted(offer: {
  id: string;
  sellerUsername: string;
  nftContract?: string;
  price: number;
}): string {
  const lines = [
    `<b>✅ OFFER COMPLETED</b>`,
    ``,
    `<b>ID:</b> <code>${escapeHtml(offer.id)}</code>`,
    `<b>Seller:</b> ${escapeHtml(offer.sellerUsername)}`,
    `<b>Price:</b> ${offer.price} TON`,
  ];
  if (offer.nftContract) {
    lines.push(`<b>NFT:</b> <code>${escapeHtml(offer.nftContract)}</code>`);
  }
  return lines.join('\n');
}

function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_MANIFEST_URL
    ? new URL(process.env.NEXT_PUBLIC_MANIFEST_URL).origin
    : 'https://bitvora.in';
}