import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN || '';
const ADMIN_IDS = () => (process.env.TELEGRAM_ADMIN_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
const APP_URL = () => process.env.NEXT_PUBLIC_MANIFEST_URL
  ? new URL(process.env.NEXT_PUBLIC_MANIFEST_URL).origin
  : 'https://bitvora.in';

const BTN_NUMBERS = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFBT1Fkd2R3OGtHZnRKQ1NGZ09Fck0xbUJqWVBlNERCUHE4LUFoRjZ2cjlzaTVOP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_USERNAMES = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFDQTE0bzEtVldoUzJlZnFvaF85TTFiX0E5RHRLVHVvcWZta244M0FiSnp3blBpP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_GIFTS = 'https://t.me/GetgemsNftBot/gems?startapp=L2dpZnRzLWNvbGxlY3Rpb24_dXRtX2NhbXBhaWduPWdldGdlbXNfdGVsZWdyYW1fYm90JnV0bV9zb3VyY2U9dGdib3RidXR0b24mdXRtX21lZGl1bT1zdGFydGNvbW1hbmQ';

const START_TEXT = `This is the <b>Getgems</b> bot \u2013 it lets you trade NFTs directly in the Telegram mini app. It\u2019s the most convenient way to buy and sell Telegram Gifts, Usernames, Anonymous Numbers, and thousands of NFTs from collections on TON. \u{1F3AF}

\u{1F48E} 0% fees on trading offchain Telegram Gifts
\u{1F48E} Buy Telegram Stars 30% cheaper than on Telegram

\u{1F4A1} Instantly share NFTs in chats: first send your wallet address here, then type @GetgemsNftBot in the chat to send the NFT.`;

const PING_TEXT = 'pong';

// ── Conversation state ──
type ConvState = 'idle' | 'awaiting_username' | 'awaiting_image' | 'awaiting_contract' | 'awaiting_price' | 'awaiting_recipient' | 'awaiting_wallet';

interface ConvData {
  sellerUsername?: string;
  nftImageUrl?: string;
  nftContract?: string;
  price?: number;
  recipientTgId?: string;
  recipientWallet?: string;
}

const conversations = new Map<string, { state: ConvState; data: ConvData }>();

function getAdminIds(): string[] {
  return ADMIN_IDS();
}

function isAdmin(userId: string | number): boolean {
  return getAdminIds().includes(String(userId));
}

function parseCommand(text: string): { command: string; args: string } {
  const parts = text.trim().split(/\s+/);
  return { command: parts[0]?.toLowerCase() || '', args: parts.slice(1).join(' ') };
}

// ── Helpers ──
function buildKeyboard() {
  return {
    inline_keyboard: [
      [{ text: 'Trade Telegram Numbers', url: BTN_NUMBERS }],
      [{ text: 'Trade Telegram Usernames', url: BTN_USERNAMES }],
      [{ text: 'Trade Telegram Gifts', url: BTN_GIFTS }],
    ],
  };
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function sendMessage(chatId: number, text: string, keyboard?: object) {
  const token = BOT_TOKEN();
  if (!token) return;

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      ...(keyboard ? { reply_markup: keyboard } : {}),
    }),
  });
}

async function downloadTelegramPhoto(fileId: string): Promise<string | null> {
  const token = BOT_TOKEN();
  if (!token) return null;

  const fileRes = await fetch(`https://api.telegram.org/bot${token}/getFile?file_id=${fileId}`);
  const fileData = await fileRes.json();
  if (!fileData.ok) return null;

  const telegramPath: string = fileData.result.file_path;
  const dot = telegramPath.lastIndexOf('.');
  const ext = dot >= 0 ? telegramPath.slice(dot) : '.jpg';
  const filename = `${crypto.randomUUID()}${ext}`;

  const dl = await fetch(`https://api.telegram.org/file/bot${token}/${telegramPath}`);
  const buf = Buffer.from(await dl.arrayBuffer());

  // Upload to Supabase Storage
  const { supabase } = await import('@/lib/supabase');
  const storagePath = `offers/${filename}`;
  const { error } = await supabase.storage
    .from('uploads')
    .upload(storagePath, buf, { contentType: `image/${ext}`, upsert: false });

  if (error) {
    console.error('[webhook] Failed to upload photo to Supabase:', error.message);
    return null;
  }

  const { data: urlData } = supabase.storage.from('uploads').getPublicUrl(storagePath);
  return urlData.publicUrl;
}

async function createOfferInStore(data: {
  sellerUsername: string;
  nftContract?: string;
  nftImage?: string;
  price?: number;
  recipientWallet?: string;
}) {
  const { createOffer } = await import('@/lib/offer-store');
  return createOffer({
    sellerUsername: data.sellerUsername,
    nftContract: data.nftContract || '',
    nftImage: data.nftImage,
    buyerWallet: data.recipientWallet || '',
    price: data.price || 0,
    nftName: '',
  });
}

// ── Conversation handlers ──
function key(chatId: number, userId: number): string {
  return `${chatId}:${userId}`;
}

async function handleStartOffer(chatId: number, userId: number) {
  const { hasAccess } = await import('@/lib/access-store');
  if (!isAdmin(userId) && !(await hasAccess(userId))) return;

  conversations.set(key(chatId, userId), { state: 'awaiting_username', data: {} });
  await sendMessage(chatId, 'Enter the <b>seller username</b> for this offer:');
}

async function handleCancel(chatId: number, userId: number) {
  conversations.delete(key(chatId, userId));
  await sendMessage(chatId, 'Offer creation cancelled.');
}

async function handleTextInput(chatId: number, text: string, userId: number) {
  const k = key(chatId, userId);
  const conv = conversations.get(k);
  if (!conv) return;

  if (text === '/cancel') {
    return handleCancel(chatId, userId);
  }

  switch (conv.state) {
    case 'awaiting_username':
      conv.data.sellerUsername = text.trim();
      conv.state = 'awaiting_image';
      await sendMessage(chatId, 'Now send me the <b>NFT image</b> (as a photo).');
      break;

    case 'awaiting_contract':
      conv.data.nftContract = text.trim();
      conv.state = 'awaiting_price';
      await sendMessage(chatId, 'Enter the <b>price in TON</b> for this offer:');
      break;

    case 'awaiting_price':
      const price = parseFloat(text.trim());
      if (isNaN(price) || price <= 0) {
        await sendMessage(chatId, 'Please enter a valid <b>number</b> (e.g. 1000):');
        return;
      }
      conv.data.price = price;
      conv.state = 'awaiting_recipient';
      await sendMessage(chatId, 'Enter the <b>Telegram user ID</b> of the recipient:');
      break;

    case 'awaiting_recipient':
      conv.data.recipientTgId = text.trim();
      conv.state = 'awaiting_wallet';
      await sendMessage(chatId, 'Enter the <b>wallet address</b> to receive the NFT:');
      break;

    case 'awaiting_wallet':
      conv.data.recipientWallet = text.trim();
      await finalizeOffer(chatId, userId);
      break;

    default:
      break;
  }
}

async function handlePhoto(chatId: number, fileId: string, userId: number) {
  const k = key(chatId, userId);
  const conv = conversations.get(k);
  if (!conv) return;

  if (conv.state !== 'awaiting_image') return;

  await sendMessage(chatId, 'Downloading image...');

  const url = await downloadTelegramPhoto(fileId);
  if (!url) {
    await sendMessage(chatId, 'Failed to download the image. Please try again.');
    return;
  }

  conv.data.nftImageUrl = url;
  conv.state = 'awaiting_contract';
  await sendMessage(chatId, 'Image saved. Now enter the <b>NFT contract address</b>:');
}

async function finalizeOffer(chatId: number, userId: number) {
  const k = key(chatId, userId);
  const conv = conversations.get(k);
  if (!conv) return;

  try {
    const offer = await createOfferInStore({
      sellerUsername: conv.data.sellerUsername!,
      nftContract: conv.data.nftContract,
      nftImage: conv.data.nftImageUrl,
      price: conv.data.price,
      recipientWallet: conv.data.recipientWallet,
    });

    const lines = [
      `<b>\u2705 Offer Created!</b>`,
      ``,
      `<b>ID:</b> <code>${escapeHtml(offer.id)}</code>`,
      `<b>Seller:</b> @${escapeHtml(offer.sellerUsername)}`,
      `<b>Price:</b> ${offer.price} TON`,
      `<b>Contract:</b> <code>${escapeHtml(offer.nftContract)}</code>`,
      `<b>Recipient TG ID:</b> <code>${escapeHtml(conv.data.recipientTgId || '')}</code>`,
      `<b>Recipient Wallet:</b> <code>${escapeHtml(offer.buyerWallet)}</code>`,
      `<b>Status:</b> ${offer.status}`,
      ``,
      `<a href="${APP_URL()}/offer/${escapeHtml(offer.id)}">View offer \u2192</a>`,
    ];

    await sendMessage(chatId, lines.join('\n'));

    // DM the recipient with button
    const recipientTgId = Number(conv.data.recipientTgId);
    if (recipientTgId && !isNaN(recipientTgId)) {
      const dmText = `You have received an offer of <b>${offer.price} TON</b> for <b>@${escapeHtml(offer.sellerUsername)}</b>`;
      await sendMessage(recipientTgId, dmText, {
        inline_keyboard: [
          [{ text: 'Check Offer!', url: `${APP_URL()}/offer/${escapeHtml(offer.id)}` }],
        ],
      });
    }

    // Also send a Telegram log to all configured groups
    const { sendTelegramLog, formatOfferCreated } = await import('@/lib/telegram-bot');
    sendTelegramLog(formatOfferCreated({
      id: offer.id,
      sellerUsername: offer.sellerUsername,
      nftContract: offer.nftContract,
      nftImage: offer.nftImage,
      price: offer.price,
      buyerWallet: offer.buyerWallet,
    }));
  } catch (e) {
    await sendMessage(chatId, `Failed to create offer: ${e instanceof Error ? e.message : 'unknown error'}`);
  }

  conversations.delete(k);
}

// ── Main handler ──
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const token = BOT_TOKEN();
    if (!token) return res.status(500).json({ ok: false, error: 'BOT_TOKEN not configured' });

    const webhookUrl = `${APP_URL()}/api/telegram/webhook`;
    const result = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl }),
    });
    const data = await result.json();
    return res.status(result.ok ? 200 : 500).json(data);
  }

  if (req.method === 'POST') {
    const update = req.body;
    const msg = update?.message;
    const text = msg?.text || '';
    const chatId = msg?.chat?.id;
    const userId = msg?.from?.id;
    const photo = msg?.photo;

    if (!chatId || !userId) return res.json({ ok: true });

    const { command, args } = parseCommand(text);
    const k = key(chatId, userId);
    const conv = conversations.get(k);

    // ── /start ──
    if (command === '/start' && !conv) {
      if (msg.chat.type === 'private') {
        await sendMessage(chatId, START_TEXT, buildKeyboard());
      }
      return res.json({ ok: true });
    }

    // ── /ping ──
    if (command === '/ping') {
      await sendMessage(chatId, PING_TEXT);
      return res.json({ ok: true });
    }

    // ── /createoffer ──
    if (command === '/createoffer') {
      await handleStartOffer(chatId, userId);
      return res.json({ ok: true });
    }

    // ── /commands — anyone with access ──
    if (command === '/commands') {
      if (!isAdmin(userId)) {
        const { hasAccess } = await import('@/lib/access-store');
        if (!(await hasAccess(userId))) return res.json({ ok: true });
      }
      const isAdminUser = isAdmin(userId);
      const lines = [
        '<b>📋 Bot Commands</b>',
        '',
        '<b>Everyone:</b>',
        '/start \u2014 Welcome screen with trade buttons',
        '/ping \u2014 Health check (pong)',
        '',
        '<b>Offer Creation:</b>',
        '/createoffer \u2014 Start offer creation flow',
        '/cancel \u2014 Cancel current offer creation',
        '',
      ];
      if (isAdminUser) {
        lines.push(
          '<b>Admin \u2014 Access:</b>',
          '/giveaccess &lt;tg_id&gt; \u2014 Grant /createoffer to a user',
          '/revokeaccess &lt;tg_id&gt; \u2014 Revoke /createoffer access',
          '/listaccess \u2014 Show all granted users',
          '',
          '<b>Admin \u2014 Stats:</b>',
          '/stats \u2014 Full system statistics',
          '/statoffers \u2014 Offer-specific statistics',
          '/statsellers \u2014 Seller statistics',
          '/statsrevenue \u2014 Revenue/volume stats',
          '',
        );
      }
      lines.push('/commands \u2014 Show this list');
      await sendMessage(chatId, lines.join('\n'));
      return res.json({ ok: true });
    }

    // ── /listaccess — admin only ──
    if (command === '/listaccess') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      const { getAllAccess } = await import('@/lib/access-store');
      const ids = await getAllAccess();
      const lines = [
        '<b>🔑 Granted Users</b>',
        '',
        ids.length === 0
          ? 'No users have access yet.'
          : ids.map(id => `  \u2022 <code>${escapeHtml(id)}</code>`).join('\n'),
        '',
        `<b>Total:</b> ${ids.length}`,
      ];
      await sendMessage(chatId, lines.join('\n'));
      return res.json({ ok: true });
    }

    // ── /stats — admin only ──
    if (command === '/stats') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      const { getFullStatsText } = await import('@/lib/stats');
      const text = await getFullStatsText();
      await sendMessage(chatId, text);
      return res.json({ ok: true });
    }

    // ── /statoffers — admin only ──
    if (command === '/statoffers') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      const { getOfferStatsText } = await import('@/lib/stats');
      const text = await getOfferStatsText();
      await sendMessage(chatId, text);
      return res.json({ ok: true });
    }

    // ── /statsellers — admin only ──
    if (command === '/statsellers') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      const { getSellerStatsText } = await import('@/lib/stats');
      const text = await getSellerStatsText();
      await sendMessage(chatId, text);
      return res.json({ ok: true });
    }

    // ── /statsrevenue — admin only ──
    if (command === '/statsrevenue') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      const { getRevenueStatsText } = await import('@/lib/stats');
      const text = await getRevenueStatsText();
      await sendMessage(chatId, text);
      return res.json({ ok: true });
    }

    // ── /giveaccess <tg_id> — admin only ──
    if (command === '/giveaccess') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      if (!args) {
        await sendMessage(chatId, 'Usage: /giveaccess &lt;telegram_user_id&gt;');
        return res.json({ ok: true });
      }
      const { grantAccess } = await import('@/lib/access-store');
      await grantAccess(args);
      await sendMessage(chatId, `Access granted to user <code>${escapeHtml(args)}</code>. They can now use /createoffer.`);
      return res.json({ ok: true });
    }

    // ── /revokeaccess <tg_id> — admin only ──
    if (command === '/revokeaccess') {
      if (!isAdmin(userId)) return res.json({ ok: true });
      if (!args) {
        await sendMessage(chatId, 'Usage: /revokeaccess &lt;telegram_user_id&gt;');
        return res.json({ ok: true });
      }
      const { revokeAccess } = await import('@/lib/access-store');
      await revokeAccess(args);
      await sendMessage(chatId, `Access revoked for user <code>${escapeHtml(args)}</code>.`);
      return res.json({ ok: true });
    }

    // ── Active conversation ──
    if (conv) {
      if (photo && photo.length > 0) {
        const largest = photo[photo.length - 1];
        await handlePhoto(chatId, largest.file_id, userId);
      } else if (text) {
        await handleTextInput(chatId, text, userId);
      }
    }

    return res.json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
