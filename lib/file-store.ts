import crypto from 'crypto';
import { supabase } from './supabase';

const BUCKET_NAME = 'offers';

async function ensureBucket(): Promise<void> {
  const { data: buckets } = await supabase.storage.listBuckets();
  if (!buckets?.find(b => b.name === BUCKET_NAME)) {
    await supabase.storage.createBucket(BUCKET_NAME, {
      public: true,
    });
  }
}

export async function saveBase64Image(base64: string): Promise<string> {
  const matches = base64.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!matches) throw new Error('Invalid base64 image data');

  const ext = matches[1] === 'jpeg' ? 'jpg' : matches[1];
  const data = Buffer.from(matches[2], 'base64');
  const filename = `${crypto.randomUUID()}.${ext}`;

  await ensureBucket();

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, data, {
      contentType: `image/${ext}`,
      cacheControl: '31536000',
      upsert: false,
    });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filename);

  return urlData.publicUrl;
}

export async function saveImageBuffer(buf: Buffer, ext: string): Promise<string> {
  const filename = `${crypto.randomUUID()}.${ext}`;

  await ensureBucket();

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filename, buf, {
      contentType: `image/${ext}`,
      cacheControl: '31536000',
      upsert: false,
    });

  if (error) throw new Error(`Upload failed: ${error.message}`);

  const { data: urlData } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(filename);

  return urlData.publicUrl;
}

export async function deleteUpload(url: string): Promise<void> {
  const filename = url.split('/').pop();
  if (!filename) return;

  await supabase.storage.from(BUCKET_NAME).remove([filename]);
}
