import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

function ensureDir() {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function getBaseUrl(): string {
  const manifestUrl = process.env.NEXT_PUBLIC_MANIFEST_URL;
  if (manifestUrl) {
    try { return new URL(manifestUrl).origin; }
    catch { /* fall through */ }
  }
  return 'http://localhost:3000';
}

export async function saveBase64Image(base64: string): Promise<string> {
  const matches = base64.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid base64 image data');

  const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const data = Buffer.from(matches[2], 'base64');
  const filename = `${crypto.randomUUID()}.${ext}`;

  ensureDir();
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), data);

  return `${getBaseUrl()}/api/uploads/${filename}`;
}

export async function saveImageBuffer(buf: Buffer, ext: string): Promise<string> {
  const filename = `${crypto.randomUUID()}.${ext}`;

  ensureDir();
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buf);

  return `${getBaseUrl()}/api/uploads/${filename}`;
}

export async function getUploadPath(filename: string): Promise<string | null> {
  const filePath = path.join(UPLOADS_DIR, filename);
  return fs.existsSync(filePath) ? path.join(UPLOADS_DIR, filename) : null;
}

export async function deleteUpload(url: string): Promise<void> {
  const prefix = `${getBaseUrl()}/api/uploads/`;
  if (!url.startsWith(prefix)) return;

  const filename = url.slice(prefix.length);
  const filePath = path.join(UPLOADS_DIR, filename);
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (e) {
    console.error('[file-store] Failed to delete upload:', e instanceof Error ? e.message : e);
  }
}

export { UPLOADS_DIR };
