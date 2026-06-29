import { query, queryOne } from '@/lib/db';

export async function grantAccess(tgId: string, grantedBy?: string): Promise<void> {
  await query(
    `INSERT INTO access (tg_id, granted_by) VALUES ($1, $2)
     ON CONFLICT (tg_id) DO UPDATE SET granted_by = EXCLUDED.granted_by`,
    [tgId, grantedBy || null]
  );
}

export async function revokeAccess(tgId: string): Promise<void> {
  await query('DELETE FROM access WHERE tg_id = $1', [tgId]);
}

export async function hasAccess(tgId: string | number): Promise<boolean> {
  const row = await queryOne<{ tg_id: string }>('SELECT tg_id FROM access WHERE tg_id = $1', [String(tgId)]);
  return row !== null;
}

export async function getAllAccess(): Promise<string[]> {
  const rows = await query<{ tg_id: string }>('SELECT tg_id FROM access ORDER BY created_at DESC');
  return rows.map(row => row.tg_id);
}
