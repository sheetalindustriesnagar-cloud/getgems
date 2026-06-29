import type { NextApiRequest, NextApiResponse } from 'next';

const BOT_TOKEN = () => process.env.TELEGRAM_BOT_TOKEN || '';
const APP_URL = () => process.env.NEXT_PUBLIC_MANIFEST_URL
  ? new URL(process.env.NEXT_PUBLIC_MANIFEST_URL).origin
  : 'https://bitvora.in';

const START_TEXT = `This is the <b>Getgems</b> bot \u{2013} it lets you trade NFTs directly in the Telegram mini app. It\u2019s the most convenient way to buy and sell Telegram Gifts, Usernames, Anonymous Numbers, and thousands of NFTs from collections on TON. \u{1F3AF}

\u{1F48E} 0% fees on trading offchain Telegram Gifts
\u{1F48E} Buy Telegram Stars 30% cheaper than on Telegram

\u{1F4A1} Instantly share NFTs in chats: first send your wallet address here, then type @GetgemsNftBot in the chat to send the NFT.`;

const BTN_NUMBERS = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFBT1Fkd2R3OGtHZnRKQ1NGZ09Fck0xbUJqWVBlNERCUHE4LUFoRjZ2cjlzaTVOP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_USERNAMES = 'https://t.me/GetgemsNftBot/gems?startapp=L2NvbGxlY3Rpb24vRVFDQTE0bzEtVldoUzJlZnFvaF85TTFiX0E5RHRLVHVvcWZta244M0FiSnp3blBpP3V0bV9jYW1wYWlnbj1nZXRnZW1zX3RlbGVncmFtX2JvdCZ1dG1fc291cmNlPXRnYm90YnV0dG9uJnV0bV9tZWRpdW09c3RhcnRjb21tYW5k';
const BTN_GIFTS = 'https://t.me/GetgemsNftBot/gems?startapp=L2dpZnRzLWNvbGxlY3Rpb24_dXRtX2NhbXBhaWduPWdldGdlbXNfdGVsZWdyYW1fYm90JnV0bV9zb3VyY2U9dGdib3RidXR0b24mdXRtX21lZGl1bT1zdGFydGNvbW1hbmQ';

function buildKeyboard() {
  return {
    inline_keyboard: [
      [{ text: 'Trade Telegram Numbers', url: BTN_NUMBERS }],
      [{ text: 'Trade Telegram Usernames', url: BTN_USERNAMES }],
      [{ text: 'Trade Telegram Gifts', url: BTN_GIFTS }],
    ],
  };
}

const PING_TEXT = 'pong';

async function sendMessage(chatId: number, text: string, keyboard: object) {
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
      reply_markup: keyboard,
    }),
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // GET — set webhook
  if (req.method === 'GET') {
    const token = BOT_TOKEN();
    if (!token) {
      return res.status(500).json({ ok: false, error: 'BOT_TOKEN not configured' });
    }

    const base = APP_URL();
    const webhookUrl = `${base}/api/telegram/webhook`;

    const result = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl }),
    });

    const data = await result.json();
    return res.status(result.ok ? 200 : 500).json(data);
  }

  // POST — receive update
  if (req.method === 'POST') {
    const update = req.body;

    const msg = update?.message;
    const text = msg?.text || '';
    const chatId = msg?.chat?.id;

    if (!chatId) return res.json({ ok: true });

    if (text === '/start') {
      await sendMessage(chatId, START_TEXT, buildKeyboard());
    } else if (text === '/ping') {
      await sendMessage(chatId, PING_TEXT, { inline_keyboard: [] });
    }

    return res.json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
