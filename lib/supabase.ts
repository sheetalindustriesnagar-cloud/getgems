import { createClient, SupabaseClient } from '@supabase/supabase-js';

let _client: SupabaseClient | null = null;
let _initError: Error | null = null;

function getClient(): SupabaseClient {
  if (_initError) throw _initError;
  if (_client) return _client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!url || !key) {
    _initError = new Error('Supabase not configured');
    throw _initError;
  }

  _client = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return _client;
}

const supabase = new Proxy<SupabaseClient>({} as SupabaseClient, {
  get(_, prop) {
    return (getClient() as any)[prop];
  },
});

export { supabase };
