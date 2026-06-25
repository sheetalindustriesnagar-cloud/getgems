import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  
  const { address } = req.body;
  if (!address) {
    return res.status(400).json({ error: 'Address is required' });
  }

  // MOCK: Save address to database
  console.log('Saved wallet connection to database:', address);
  
  return res.status(200).json({ success: true, message: 'Saved successfully' });
}
