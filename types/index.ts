export interface NFT {
  id: string;
  name: string;
  description?: string;
  image: string;
  collection: CollectionBrief;
  owner: UserBrief;
  price?: string;
  priceUsd?: string;
  currency?: 'TON' | 'USDT';
  isOnSale: boolean;
  isAuction: boolean;
  attributes?: NFTAttribute[];
  createdAt: string;
  rarity?: string;
  contractAddress?: string;
}

export interface NFTAttribute {
  traitType: string;
  value: string;
  rarity?: number;
}

export interface CollectionBrief {
  id: string;
  name: string;
  slug?: string;
  image: string;
  verified?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  image: string;
  banner?: string;
  verified: boolean;
  owner?: UserBrief;
  floorPrice?: string;
  totalVolume?: string;
  totalItems: number;
  totalOwners: number;
  nfts: NFT[];
  category?: string;
}

export interface UserBrief {
  id: string;
  name?: string;
  avatar?: string;
  verified?: boolean;
}

export interface User {
  id: string;
  name?: string;
  bio?: string;
  avatar?: string;
  banner?: string;
  verified: boolean;
  totalNFTs: number;
  totalCollections: number;
  totalVolume?: string;
  collected: NFT[];
  created: NFT[];
  onSale: NFT[];
}

export interface Banner {
  id: string;
  image: string;
  title?: string;
  description?: string;
  badge?: string | null;
  url?: string | null;
  gradientColor?: string | null;
}

export interface TopCollection {
  rank: number;
  collection: CollectionBrief;
  floorPrice: string;
  totalVolume: string;
  volumeChange24h: number;
  owners: number;
  items: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  nftCount: number;
}

export interface NFTRoyalty {
  address: string;
  percent: number;
}

export interface GiftType {
  name: string;
  slug: string;
  count: number;
}

export interface GiftNFT {
  id: string;
  name: string;
  image: string;
  lottie?: string;
  collection: string;
  attributes?: NFTAttribute[];
  price?: string;
}

export type OfferStatus = 'pending' | 'completed' | 'expired';

export interface Offer {
  id: string;
  sellerUsername: string;
  nftContract: string;
  nftName?: string;
  nftImage?: string;
  buyerWallet: string;
  price: number;
  status: OfferStatus;
  createdAt: string;
}

export interface Seller {
  id: string;
  username: string;
  walletAddress: string;
  walletAuthToken: string;
  offers: string[];
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, unknown>;
}
