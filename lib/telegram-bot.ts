const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getTargetChatIds(): string[] {
  const ids: string[] = [];
  const groups = process.env.TELEGRAM_LOG_GROUP_IDS || '';
  for (const id of groups.split(',')) {
    const trimmed = id.trim();
    if (trimmed) ids.push(trimmed);
  }
  if (ids.length === 0 && process.env.TELEGRAM_CHAT_ID) {
    ids.push(process.env.TELEGRAM_CHAT_ID);
  }
  return ids;
}

export async function sendTelegramLog(message: string): Promise<boolean> {
  const token = BOT_TOKEN();
  const chatIds = getTargetChatIds();
  if (!token || chatIds.length === 0) return false;

  let ok = false;
  for (const chatId of chatIds) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        }
      );
      if (res.ok) ok = true;
    } catch {
      console.error(`[telegram] Failed to send message to ${chatId}`);
    }
  }
  return ok;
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
  lines.push(``, `<a href="${tgOfferUrl(offer.id)}">Open offer \u2192</a>`);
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

function getTgAppUrl(): string {
  return process.env.TELEGRAM_APP_URL || 'https://t.me/GetgemsNftzBot/GetgemsNftbots';
}

export function tgOfferUrl(offerId: string): string {
  return `${getTgAppUrl()}?startapp=offer_${offerId}`;
}
