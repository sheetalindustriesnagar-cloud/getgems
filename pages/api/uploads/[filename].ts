import type { NextApiRequest, NextApiResponse } from 'next';
import { getUploadPath } from '@/lib/file-store';
import fs from 'fs/promises';

const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { filename } = req.query;
  if (typeof filename !== 'string') {
    return res.status(400).json({ error: 'Invalid filename' });
  }

  const ext = filename.split('.').pop() || '';
  const mime = MIME[ext] || 'application/octet-stream';

  const filePath = await getUploadPath(filename);
  if (!filePath) {
    return res.status(404).json({ error: 'File not found' });
  }

  try {
    const data = await fs.readFile(filePath);
    res.setHeader('Content-Type', mime);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(data);
  } catch {
    res.status(404).json({ error: 'File not found' });
  }
}