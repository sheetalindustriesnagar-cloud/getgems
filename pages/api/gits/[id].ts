import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const base = path.join(process.cwd(), 'public');

const fileMap: Record<string, { dir: string; file: string }> = {
  g0: { dir: 'gits', file: 'Diamond Ring #15246.jpg' },
  g1: { dir: 'gits', file: 'Input Key #75896.jpg' },
  g2: { dir: 'gits', file: 'Khabib\u2019s Papakha #8872.jpg' },
  g3: { dir: 'gits', file: 'Scared Cat #3021.jpg' },
  g4: { dir: 'gits', file: 'Small Harvest God #174.jpg' },
  g5: { dir: 'gits', file: 'Snoop Cigar #89941.jpg' },
  g6: { dir: 'gits', file: 'Swiss Watch #10523.jpg' },
  g7: { dir: 'gits', file: 'Swiss Watch #13612.jpg' },
  g8: { dir: 'gits', file: 'Swiss Watch #15092.jpg' },
  g9: { dir: 'gits', file: 'Toy Bear #27625.jpg' },
  g10: { dir: 'gits', file: 'Toy Bear #7217.jpg' },
  g11: { dir: 'gits', file: 'Victory Medal #24327.jpg' },
  g12: { dir: 'gits', file: 'Vintage Cigar #15264.jpg' },
  g13: { dir: 'gits', file: 'Vintage Cigar #16776.jpg' },
  g14: { dir: 'gits', file: 'Vintage Cigar #16966.jpg' },
  g15: { dir: 'gits', file: 'Vintage Cigar #20978.jpg' },
  g16: { dir: 'gits', file: 'Vintage Cigar #26509.jpg' },
  g17: { dir: 'gits', file: 'Vintage Cigar #5150.jpg' },
  g18: { dir: 'gits', file: 'Vintage Cigar #670.jpg' },
  g19: { dir: 'gits', file: 'unicorn@tmail.ton.jpg' },
  n0: { dir: 'numbers', file: '5041858763454876673.jpg' },
  n1: { dir: 'numbers', file: '5041858763454876674.jpg' },
  n2: { dir: 'numbers', file: '5041858763454876675.jpg' },
  n3: { dir: 'numbers', file: '5041858763454876676.jpg' },
  n4: { dir: 'numbers', file: '5041858763454876677.jpg' },
  n5: { dir: 'numbers', file: '5041858763454876678.jpg' },
  f0: { dir: 'featured', file: '5041858763454876656.jpg' },
  f1: { dir: 'featured', file: '5041858763454876657.jpg' },
  f2: { dir: 'featured', file: '5041858763454876658.jpg' },
  a0: { dir: 'about-ton-nft', file: '5041858763454876659.jpg' },
  a1: { dir: 'about-ton-nft', file: '5041858763454876660.jpg' },
  a2: { dir: 'about-ton-nft', file: '5041858763454876661.jpg' },
  a3: { dir: 'about-ton-nft', file: '5041858763454876662.jpg' },
  a4: { dir: 'about-ton-nft', file: '5041858763454876663.jpg' },
  a5: { dir: 'about-ton-nft', file: '5041858763454876664.jpg' },
  e0: { dir: 'explorer', file: '232.jpg' },
  e1: { dir: 'explorer', file: '5041858763454876666.jpg' },
  e2: { dir: 'explorer', file: '5041858763454876667.jpg' },
  e3: { dir: 'explorer', file: '5041858763454876668.jpg' },
  e4: { dir: 'explorer', file: '5041858763454876669.jpg' },
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const entry = fileMap[id as string];
  if (!entry) return res.status(404).end();

  const p = path.join(base, entry.dir, entry.file);
  if (!fs.existsSync(p)) return res.status(404).end();

  const ext = path.extname(entry.file).toLowerCase();
  const mime: Record<string, string> = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp' };
  res.setHeader('Content-Type', mime[ext] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  fs.createReadStream(p).pipe(res);
}
