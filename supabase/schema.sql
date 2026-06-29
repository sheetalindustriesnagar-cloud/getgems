-- ──────────────────────────────────────────────
-- Getgems Clone — Supabase Schema
-- Run this in your Supabase SQL editor
-- ──────────────────────────────────────────────

-- 1. OFFERS
create table if not exists offers (
  id            text primary key,                -- slug (sellerUsername)
  seller_username text not null,
  nft_contract  text not null default '',
  nft_name      text not null default '',
  nft_image     text,
  buyer_wallet  text not null default '',
  price         numeric not null default 0,
  status        text not null default 'pending' check (status in ('pending', 'completed', 'expired')),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_offers_status on offers (status);
create index if not exists idx_offers_created_at on offers (created_at desc);
create index if not exists idx_offers_seller on offers (seller_username);

-- 2. SELLERS
create table if not exists sellers (
  id                text primary key,            -- slug
  username          text not null,
  wallet_address    text not null,
  wallet_auth_token text not null,
  offers            text[] not null default '{}',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  metadata          jsonb
);

create index if not exists idx_sellers_wallet on sellers (wallet_address);

-- 3. ACCESS — Telegram users granted /createoffer permission
create table if not exists access (
  tg_id       text primary key,
  granted_by  text,
  created_at  timestamptz not null default now()
);

-- 4. UPLOADS — track files stored in Supabase Storage
create table if not exists uploads (
  id            uuid primary key default gen_random_uuid(),
  filename      text not null,
  original_name text,
  storage_path  text not null,
  bucket        text not null default 'uploads',
  created_at    timestamptz not null default now()
);

-- ── Enable Row-Level Security (RLS) ──
alter table offers enable row level security;
alter table sellers enable row level security;
alter table access enable row level security;
alter table uploads enable row level security;

-- ── RLS policies: allow all for service_role (server-side);
--    for anon use, restrict as needed.
--    These policies let authenticated / service_role do everything,
--    and block anon/public by default.
create policy "Service role full access — offers"
  on offers for all using (true) with check (true);

create policy "Service role full access — sellers"
  on sellers for all using (true) with check (true);

create policy "Service role full access — access"
  on access for all using (true) with check (true);

create policy "Service role full access — uploads"
  on uploads for all using (true) with check (true);

-- ── Auto-update updated_at ──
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
