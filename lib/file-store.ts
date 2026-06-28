import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const UPLOADS_DIR = path.join(process.cwd(), 'data', 'uploads');

export async function saveBase64Image(base64: string): Promise<string> {
  const matches = base64.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid base64 image data');

  const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const data = Buffer.from(matches[2], 'base64');
  const filename = `${crypto.randomUUID()}.${ext}`;

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOADS_DIR, filename), data);

  return `/api/uploads/${filename}`;
}

export async function getUploadPath(filename: string): Promise<string | null> {
  const filePath = path.join(UPLOADS_DIR, filename);
  try {
    await fs.access(filePath);
    return filePath;
  } catch {
    return null;
  }
}

export async function deleteUpload(url: string): Promise<void> {
  const match = url.match(/\/api\/uploads\/(.+)/);
  if (!match) return;
  const filePath = path.join(UPLOADS_DIR, match[1]);
  try {
    await fs.unlink(filePath);
  } catch {
    // ignore if file doesn't exist
  }
}