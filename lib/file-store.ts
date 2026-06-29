import { supabase } from '@/lib/supabase';
import crypto from 'crypto';

const BUCKET = 'uploads';

function ensureBucket() {
  // Bucket must be created manually or via Supabase dashboard.
  // We don't auto-create to avoid permission issues.
}

export async function saveBase64Image(base64: string): Promise<string> {
  const matches = base64.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid base64 image data');

  const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const data = Buffer.from(matches[2], 'base64');
  const filename = `${crypto.randomUUID()}.${ext}`;
  const storagePath = `offers/${filename}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, data, {
      contentType: `image/${ext}`,
      upsert: false,
    });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(storagePath);

  return urlData.publicUrl;
}

export async function getUploadPath(filename: string): Promise<string | null> {
  const storagePath = `offers/${filename}`;
  const { data } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(storagePath);

  // Verify it exists by attempting a head request
  try {
    const res = await fetch(data.publicUrl, { method: 'HEAD' });
    return res.ok ? data.publicUrl : null;
  } catch {
    return null;
  }
}

export async function deleteUpload(url: string): Promise<void> {
  // Extract path from public URL
  const publicUrl = supabase.storage.from(BUCKET).getPublicUrl('').data.publicUrl;
  const baseUrl = publicUrl.replace(/\/$/, '');
  if (!url.startsWith(baseUrl)) return;

  const storagePath = url.slice(baseUrl.length + 1);
  if (!storagePath) return;

  const { error } = await supabase.storage
    .from(BUCKET)
    .remove([storagePath]);

  if (error) console.error('[file-store] Failed to delete upload:', error.message);
}
