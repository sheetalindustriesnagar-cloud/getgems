import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');

function getExt(base64OrExt: string): string {
  const m = base64OrExt.match(/^data:image\/(\w+);base64,/);
  if (m) return m[1] === 'jpeg' ? 'jpg' : m[1];
  return base64OrExt.startsWith('.') ? base64OrExt.slice(1) : base64OrExt;
}

function ensureDir(): void {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export async function saveBase64Image(base64: string): Promise<string> {
  const matches = base64.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid base64 image data');

  const ext = getExt(base64);
  const data = Buffer.from(matches[2], 'base64');
  const filename = `${crypto.randomUUID()}.${ext}`;

  ensureDir();
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), data);

  return `/uploads/${filename}`;
}

export async function saveImageBuffer(buf: Buffer, ext: string): Promise<string> {
  const filename = `${crypto.randomUUID()}.${ext.startsWith('.') ? ext.slice(1) : ext}`;

  ensureDir();
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buf);

  return `/uploads/${filename}`;
}

export async function deleteUpload(url: string): Promise<void> {
  const filename = url.split('/').pop();
  if (!filename) return;

  const filepath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
}
