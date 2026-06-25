CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  seller_username TEXT NOT NULL,
  nft_contract TEXT NOT NULL,
  nft_name TEXT,
  nft_image TEXT,
  buyer_wallet TEXT NOT NULL,
  price TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'expired')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_offers_status ON offers (status);
CREATE INDEX IF NOT EXISTS idx_offers_buyer_wallet ON offers (buyer_wallet);
