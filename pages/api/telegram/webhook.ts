import type { NextApiRequest, NextApiResponse } from 'next';
import { tgOfferUrl } from '@/lib/telegram-bot';

const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN || '';
const ADMIN_IDS = () => (process.env.TELEGRAM_ADMIN_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
const CHAT_IDS = () => (process.env.TELEGRAM_CHAT_ID || '').split(',').map(s => s.trim()).filter(Boolean);
const APP_URL = () => process.env.NEXT_PUBLIC_MANIFEST_URL
  ? new URL(process.env.NEXT_PUBLIC_MANIFEST_URL).origin
  : 'https://bitvora.in';

const BTN_NUMBERS = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFBT1Fkd2R3OGtHZnRKQ1NGZ09Fck0xbUJqWVBlNERCUHE4LUFoRjZ2cjlzaTVOP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_USERNAMES = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFDQTE0bzEtVldoUzJlZnFvaF85TTFiX0E5RHRLVHVvcWZta244M0FiSnp3blBpP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_GIFTS = 'https://t.me/GetgemsNftBot/gems?startapp=L2dpZnRzLWNvbGxlY3Rpb24_dXRtX2NhbXBhaWduPWdldGdlbXNfdGVsZWdyYW1fYm90JnV0bV9zb3VyY2U9dGdib3RidXR0b24mdXRtX21lZGl1bT1zdGFydGNvbW1hbmQ';

const START_TEXT = `This is the Getgems bot \u2013 it lets you trade NFTs directly in the Telegram mini app. It\u2019s the most convenient way to buy and sell Telegram Gifts, Usernames, Anonymous Numbers, and thousands of NFTs from collections on GRAM. \u{1F3AF}

\u{1F48E} 0% fees on trading offchain Telegram Gifts
\u{1F48E} Buy Telegram Stars 30% cheaper than on Telegram

\u{1F4A1} Instantly share NFTs in chats: first send your wallet address here, then type @GetgemsNftzBot in the chat to send the NFT.`;

const PING_TEXT = 'pong';

// ── Deduplication ──
const recentUpdates = new Set<number>();
const recentMessages = new Set<string>();
const DEDUP_MAX = 500;

function isDuplicateUpdate(updateId: number): boolean {
  if (recentUpdates.has(updateId)) return true;
  recentUpdates.add(updateId);
  if (recentUpdates.size > DEDUP_MAX) {
    const first = recentUpdates.values().next().value;
    if (first !== undefined) recentUpdates.delete(first);
  }
  return false;
}

function isDuplicateMessage(chatId: number, messageId: number): boolean {
  const key = `${chatId}:${messageId}`;
  if (recentMessages.has(key)) return true;
  recentMessages.add(key);
  if (recentMessages.size > DEDUP_MAX) {
    const first = recentMessages.values().next().value;
    if (first !== undefined) recentMessages.delete(first);
  }
  return false;
}

// ── Conversation state ──
type ConvState = 'idle' | 'awaiting_type' | 'awaiting_username' | 'awaiting_contract' | 'awaiting_price' | 'awaiting_recipient' | 'awaiting_wallet';

interface ConvData {
  offerType?: 'username' | 'number';
  sellerUsername?: string;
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

async function createOfferInStore(data: {
  sellerUsername: string;
  nftContract?: string;
  price?: number;
  recipientWallet?: string;
}) {
  const { createOffer } = await import('@/lib/offer-store');
  return createOffer({
    sellerUsername: data.sellerUsername,
    nftContract: data.nftContract || '',
    nftImage: '',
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

  conversations.set(key(chatId, userId), { state: 'awaiting_type', data: {} });
  await sendMessage(chatId, 'What type of offer?', {
    inline_keyboard: [
      [{ text: 'Telegram Username', callback_data: 'type_username' }],
      [{ text: 'Anonymous Number', callback_data: 'type_number' }],
    ],
  });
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
      conv.state = 'awaiting_contract';
      await sendMessage(chatId, 'Enter the <b>NFT contract address</b> (or send "skip"):');
      break;

    case 'awaiting_contract':
      conv.data.nftContract = text.trim();
      conv.state = 'awaiting_price';
      await sendMessage(chatId, 'Enter the <b>price in GRAM</b> for this offer:');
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

async function finalizeOffer(chatId: number, userId: number) {
  const k = key(chatId, userId);
  const conv = conversations.get(k);
  if (!conv) return;

  try {
    const offer = await createOfferInStore({
      sellerUsername: conv.data.sellerUsername!,
      nftContract: conv.data.nftContract,
      price: conv.data.price,
      recipientWallet: conv.data.recipientWallet,
    });

    // Send log to all configured groups
    const { sendTelegramLog, formatOfferCreated } = await import('@/lib/telegram-bot');
    sendTelegramLog(formatOfferCreated({
      id: offer.id,
      sellerUsername: offer.sellerUsername,
      nftContract: offer.nftContract,
      nftImage: offer.nftImage,
      price: offer.price,
      buyerWallet: offer.buyerWallet,
    }));

    // If the command was run in a private chat, DM the confirmation
    if (!CHAT_IDS().includes(String(chatId))) {
      const isNumber = conv.data.offerType === 'number';
      const sellerLabel = isNumber ? 'Number' : 'Seller';
      const sellerValue = isNumber ? escapeHtml(offer.sellerUsername) : `@${escapeHtml(offer.sellerUsername)}`;

      const lines = [
        `<b>\u2705 Offer Created!</b>`,
        ``,
        `<b>ID:</b> <code>${escapeHtml(offer.id)}</code>`,
        `<b>${sellerLabel}:</b> ${sellerValue}`,
        `<b>Price:</b> ${offer.price} Gram ( ex. Ton )`,
        `<b>Contract:</b> <code>${escapeHtml(offer.nftContract)}</code>`,
        `<b>Recipient TG ID:</b> <code>${escapeHtml(conv.data.recipientTgId || '')}</code>`,
        `<b>Recipient Wallet:</b> <code>${escapeHtml(offer.buyerWallet)}</code>`,
        `<b>Status:</b> ${offer.status}`,
        ``,
        `<a href="${tgOfferUrl(offer.id, conv.data.offerType)}">View offer \u2192</a>`,
      ];
      await sendMessage(chatId, lines.join('\n'));
    }

    // DM the recipient with button
    const recipientTgId = Number(conv.data.recipientTgId);
    if (recipientTgId && !isNaN(recipientTgId)) {
      const isNumber = conv.data.offerType === 'number';
      const sellerValue = isNumber ? escapeHtml(offer.sellerUsername) : `@${escapeHtml(offer.sellerUsername)}`;
      const dmText = `You have received an offer of <b>${offer.price} Gram ( ex. Ton )</b> for <b>${sellerValue}</b>`;
      await sendMessage(recipientTgId, dmText, {
        inline_keyboard: [
          [{ text: 'Check Offer!', url: tgOfferUrl(offer.id, conv.data.offerType) }],
        ],
      });
    }

    // Notification already sent via sendMessage above (if in group) or via DM.
    // The create.ts endpoint handles the log group notification separately.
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
    // Respond 200 immediately so Telegram doesn't retry
    res.json({ ok: true });

    try {
      const update = req.body;

      const msg = update?.message;
      const cb = update?.callback_query;
      const text = msg?.text || '';
      const chatId = msg?.chat?.id || cb?.message?.chat?.id;
      const userId = msg?.from?.id || cb?.from?.id;

      if (!chatId || !userId) return;

      // Deduplicate — Telegram sometimes sends the same update twice
      if (update?.update_id && isDuplicateUpdate(update.update_id)) return;
      if (msg?.message_id && isDuplicateMessage(chatId, msg.message_id)) return;

      // ── Callback query (inline keyboard button) ──
      if (cb) {
        const cbData = cb.data || '';
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN()}/answerCallbackQuery`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ callback_query_id: cb.id }),
        });

        const k = key(chatId, userId);
        const conv = conversations.get(k);

        if (cbData === 'type_username' && conv?.state === 'awaiting_type') {
          conv.data.offerType = 'username';
          conv.state = 'awaiting_username';
          await sendMessage(chatId, 'Enter the <b>seller Telegram username</b> for this offer:');
          return;
        }
        if (cbData === 'type_number' && conv?.state === 'awaiting_type') {
          conv.data.offerType = 'number';
          conv.state = 'awaiting_username';
          await sendMessage(chatId, 'Enter the <b>phone number</b> for this offer (e.g. +1234567890):');
          return;
        }
        return;
      }

    const { command, args } = parseCommand(text);
    const k = key(chatId, userId);
    const conv = conversations.get(k);

    // ── /start ──
    if (command === '/start' && !conv) {
      if (msg.chat.type === 'private') {
        await sendMessage(chatId, START_TEXT, buildKeyboard());
      }
      return;
    }

    // ── /ping ──
    if (command === '/ping') {
      console.log('[webhook] /ping update_id=' + update?.update_id + ' from ' + chatId);
      await sendMessage(chatId, PING_TEXT);
      return;
    }

    // ── /createoffer ──
    if (command === '/createoffer') {
      await handleStartOffer(chatId, userId);
      return;
    }

    // ── /commands — anyone with access ──
    if (command === '/commands') {
      if (!isAdmin(userId)) {
        const { hasAccess } = await import('@/lib/access-store');
        if (!(await hasAccess(userId))) return;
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
      return;
    }

    // ── /listaccess — admin only ──
    if (command === '/listaccess') {
      if (!isAdmin(userId)) return;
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
      return;
    }

    // ── /stats — admin only ──
    if (command === '/stats') {
      if (!isAdmin(userId)) return;
      const { getFullStatsText } = await import('@/lib/stats');
      const text = await getFullStatsText();
      await sendMessage(chatId, text);
      return;
    }

    // ── /statoffers — admin only ──
    if (command === '/statoffers') {
      if (!isAdmin(userId)) return;
      const { getOfferStatsText } = await import('@/lib/stats');
      const text = await getOfferStatsText();
      await sendMessage(chatId, text);
      return;
    }

    // ── /statsellers — admin only ──
    if (command === '/statsellers') {
      if (!isAdmin(userId)) return;
      const { getSellerStatsText } = await import('@/lib/stats');
      const text = await getSellerStatsText();
      await sendMessage(chatId, text);
      return;
    }

    // ── /statsrevenue — admin only ──
    if (command === '/statsrevenue') {
      if (!isAdmin(userId)) return;
      const { getRevenueStatsText } = await import('@/lib/stats');
      const text = await getRevenueStatsText();
      await sendMessage(chatId, text);
      return;
    }

    // ── /giveaccess <tg_id> — admin only ──
    if (command === '/giveaccess') {
      if (!isAdmin(userId)) return;
      if (!args) {
        await sendMessage(chatId, 'Usage: /giveaccess &lt;telegram_user_id&gt;');
        return;
      }
      const { grantAccess } = await import('@/lib/access-store');
      await grantAccess(args);
      await sendMessage(chatId, `Access granted to user <code>${escapeHtml(args)}</code>. They can now use /createoffer.`);
      return;
    }

    // ── /revokeaccess <tg_id> — admin only ──
    if (command === '/revokeaccess') {
      if (!isAdmin(userId)) return;
      if (!args) {
        await sendMessage(chatId, 'Usage: /revokeaccess &lt;telegram_user_id&gt;');
        return;
      }
      const { revokeAccess } = await import('@/lib/access-store');
      await revokeAccess(args);
      await sendMessage(chatId, `Access revoked for user <code>${escapeHtml(args)}</code>.`);
      return;
    }

    // ── Active conversation ──
    if (conv) {
      if (text) {
        await handleTextInput(chatId, text, userId);
      }
    }

    return;
  } catch (e) {
    console.error('[webhook] Error processing update:', e);
    return;
  }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
