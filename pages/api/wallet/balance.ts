import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { address } = req.query;

  if (!address || typeof address !== 'string') {
    return res.status(400).json({ error: 'Missing address parameter' });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const apiRes = await fetch(`https://tonapi.io/v2/accounts/${encodeURIComponent(address)}`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Getgems-App/1.0',
      },
    });
    clearTimeout(timeout);

    if (apiRes.ok) {
      const data = await apiRes.json();
      const nanoBalance = typeof data.balance === 'number' ? data.balance : Number(data.balance || 0);
      const tonBalance = nanoBalance / 1e9;
      return res.status(200).json({
        address,
        balance: tonBalance,
        status: data.status || 'active',
        name: data.name || null,
      });
    }

    return res.status(200).json({ address, balance: 0 });
  } catch (err) {
    return res.status(200).json({ address, balance: 0 });
  }
}
