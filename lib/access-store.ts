import { supabase } from './supabase';

export async function grantAccess(tgId: string, grantedBy?: string): Promise<void> {
  const { error } = await supabase
    .from('access')
    .upsert({ tg_id: tgId, granted_by: grantedBy || null }, { onConflict: 'tg_id' });

  if (error) throw new Error(`Failed to grant access: ${error.message}`);
}

export async function revokeAccess(tgId: string): Promise<void> {
  const { error } = await supabase
    .from('access')
    .delete()
    .eq('tg_id', tgId);

  if (error) throw new Error(`Failed to revoke access: ${error.message}`);
}

export async function hasAccess(tgId: string | number): Promise<boolean> {
  const { data, error } = await supabase
    .from('access')
    .select('tg_id')
    .eq('tg_id', String(tgId))
    .single();

  return !error && data !== null;
}

export async function getAllAccess(): Promise<string[]> {
  const { data, error } = await supabase
    .from('access')
    .select('tg_id')
    .order('created_at', { ascending: false });

  if (error) return [];
  return data.map(row => row.tg_id);
}
