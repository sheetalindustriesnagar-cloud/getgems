-- ────────────────────────────────────────────────────────────────
-- Getgems Clone — Database Schema
-- This file is auto-run by PostgreSQL on first container start
-- (mounted at /docker-entrypoint-initdb.d/)
-- ────────────────────────────────────────────────────────────────

create extension if not exists pgcrypto;

-- ── 1. OFFERS ──────────────────────────────────────────────────
create table if not exists offers (
  id              text primary key,
  seller_username text not null,
  nft_contract    text not null default '',
  nft_name        text not null default '',
  nft_image       text,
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
  id                text primary key,
  username          text not null,
  wallet_address    text not null,
  wallet_auth_token text not null,
  offers            text[] not null default '{}',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  metadata          jsonb
);

create index if not exists idx_sellers_wallet on sellers (wallet_address);

-- ── 3. ACCESS (granted /createoffer permission) ───────────────
create table if not exists access (
  tg_id       text primary key,
  granted_by  text,
  created_at  timestamptz not null default now()
);

-- ── 4. AUTO-UPDATE updated_at ──────────────────────────────────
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
