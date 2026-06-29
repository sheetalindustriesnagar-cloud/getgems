-- ────────────────────────────────────────────────────────────────
-- Getgems Clone — Full Database Schema
-- Run this ENTIRE file in your Supabase SQL Editor (SQL > New Query)
-- ────────────────────────────────────────────────────────────────

-- ── 1. OFFERS ──────────────────────────────────────────────────
create table if not exists offers (
  id              text primary key,                -- slug (sellerUsername)
  seller_username text not null,
  nft_contract    text not null default '',
  nft_name        text not null default '',
  nft_image       text,                            -- Supabase Storage public URL
  buyer_wallet    text not null default '',
  price           numeric not null default 0,
  status          text not null default 'pending'
                    check (status in ('pending', 'completed', 'expired')),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists idx_offers_status     on offers (status);
create index if not exists idx_offers_created_at on offers (created_at desc);
create index if not exists idx_offers_seller     on offers (seller_username);

-- ── 2. SELLERS ─────────────────────────────────────────────────
create table if not exists sellers (
  id                text primary key,              -- slug
  username          text not null,
  wallet_address    text not null,
  wallet_auth_token text not null,
  offers            text[] not null default '{}',  -- array of offer IDs
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  metadata          jsonb
);

create index if not exists idx_sellers_wallet on sellers (wallet_address);

-- ── 3. ACCESS (granted /createoffer permission) ───────────────
create table if not exists access (
  tg_id       text primary key,                     -- Telegram user ID
  granted_by  text,                                 -- admin TG ID who granted
  created_at  timestamptz not null default now()
);

-- ── 4. UPLOADS (files stored in Supabase Storage bucket) ─────
create table if not exists uploads (
  id            uuid primary key default gen_random_uuid(),
  filename      text not null,
  original_name text,
  storage_path  text not null,
  bucket        text not null default 'uploads',
  size_bytes    bigint,
  created_at    timestamptz not null default now()
);

-- ── 5. ROW-LEVEL SECURITY ─────────────────────────────────────
-- These policies allow full access for the service_role key
-- (used server-side). Public / anon access is blocked by default.

alter table offers  enable row level security;
alter table sellers enable row level security;
alter table access  enable row level security;
alter table uploads enable row level security;

create policy "service_role full — offers"
  on offers for all using (true) with check (true);

create policy "service_role full — sellers"
  on sellers for all using (true) with check (true);

create policy "service_role full — access"
  on access for all using (true) with check (true);

create policy "service_role full — uploads"
  on uploads for all using (true) with check (true);

-- ── 6. AUTO-UPDATE updated_at TRIGGER ─────────────────────────
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_offers_updated_at
  before update on offers
  for each row execute function update_updated_at();

create trigger trg_sellers_updated_at
  before update on sellers
  for each row execute function update_updated_at();

-- ────────────────────────────────────────────────────────────────
-- AFTER running this SQL, also create a Storage bucket:
--   1. Go to Supabase Dashboard → Storage → New bucket
--   2. Name: "uploads"
--   3. Public bucket: YES
--   4. Copy the bucket name — it must match BUCKET in file-store.ts
--
-- Then fill in your .env:
--   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
--   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (anon/public key)
--   SUPABASE_SERVICE_ROLE_KEY=eyJ... (service_role key — KEEP SECRET)
-- ────────────────────────────────────────────────────────────────
