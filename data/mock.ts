import { Banner, Collection, NFT, User, TopCollection, GiftType, GiftNFT } from '@/types';

export const banners: Banner[] = [
  {
    id: '1',
    image: 'https://i.getgems.io/Jc3DLCkBiKR83cQCp7_r8OQw-_JR9ad9wXa2Dayp4K4/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi96OTJrdjlpc3Qzank2bHo2eDF2MjBnYnM6ZW4vMjQ3MTkvcG9seW1hcmtldF9lZWE2YjRhMTQ5LnBuZw.jpg',
    title: 'POLYMARKET ON TELEGRAM',
    description: 'Join over 1M+ users who are already trading on Polymarket #ad',
    badge: null,
    gradientColor: null,
  },
  {
    id: '4',
    image: 'https://i.getgems.io/xqdw4m9bvgVkOt4qPWPMSCglJfJaVWexcTSg-LPX_vQ/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi92YTN4YjJjamhrZThsa21zMTJteWd2ZDE6ZW4vMjI0NzQvY2hhaW5zaW1fOTc0MDkwNDZlOC53ZWJw.jpg',
    title: 'CHAINSIM',
    description: 'Decentralized, anonymous Web3 numbers powered by TON #ad',
    badge: null,
    gradientColor: null,
  },
  {
    id: '5',
    image: 'https://i.getgems.io/U_c2OUweuqI1-etKE03vidgTgpZAMV14Jy3FPgM9rdE/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi90eXZ4dnNuNXV6NWI2dm1pNWlocDRjYjA6ZW4vMjQ3ODQvcGhvdG9fMjAyNl8wNl8yMl8xN180MF8zM182Y2FlMzY0MWZkLmpwZWc.jpg',
    title: 'BUNDLES ON GETGEMS',
    description: 'Add offchain gifts into a single bundle and sell them with no fees',
    badge: null,
    gradientColor: null,
  },
  {
    id: '3',
    image: 'https://i.getgems.io/FUXmtvu9gSz5-RCOtf22QoXRv1vRfEYNDe1YRxdwv5U/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9rdDFmNWVvdm9hY2l2emxpdzR4a3pvODA6ZW4vMjQ4MTcvNF9iYW5uZXJfa29waXlhXzQxXzk1Y2JiNTdiNTYucG5n.jpg',
    title: 'VICE CREAM #152095',
    description: 'Grab Telegram Gifts for less with Lucky Buy. Trade offchain with 0% fees',
    badge: 'LUCKY BUY',
    gradientColor: null,
  },
  {
    id: '2',
    image: 'https://i.getgems.io/6zSX7xs7bvJ0lXSWHSR6BnAiC1wUoQrK6PaHo9Qjrn4/rs:fill:500:500:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2FkbWluLXBhbmVsL2Jhbm5lcnMtcHJvZHVjdGlvbi9jeTd1Zjh1bWZucWFmMmh6cmZ4eHY5dG06ZW4vMTc1MjQvMzBfc3RhcnNfOGJlZDczZGM1NC5wbmc.jpg',
    title: 'TG STARS ON GETGEMS',
    description: 'Get Stars 30% cheaper than inside Telegram',
    badge: null,
    gradientColor: null,
  },
];

export interface RankingItem {
  rank: number;
  name: string;
  avatar: string;
  verified: boolean;
  floor: string;
  volume: string;
  change: string | null;
  subtitle?: string;
  isRedChange?: boolean;
}

export const topCollectionsData: RankingItem[] = [
  { rank: 1, name: 'Anonymous Telegram Numbers', avatar: 'https://nft.fragment.com/collection/numbers.webp', verified: true, floor: '1735.01 GRAM', volume: '140.7K', change: '+77%' },
  { rank: 2, name: 'Telegram Usernames', avatar: 'https://nft.fragment.com/collection/usernames.webp', verified: true, floor: '5.35 GRAM', volume: '62.5K', change: '-15%', isRedChange: true },
  { rank: 3, name: 'Ducky Gods - DUCK x MY x DUCK', avatar: 'https://s.getgems.io/nft/c/651fcc132a22055620cb25d8/avatar/3716075199.png', verified: true, floor: '27.5 GRAM', volume: '2.3K', change: '+16%' },
  { rank: 4, name: 'Scared Cats', avatar: 'https://nft.fragment.com/collection/scaredcats.webp', verified: true, floor: '154 GRAM', volume: '2.2K', change: '-35%', isRedChange: true },
  { rank: 5, name: 'TON DNS Domains', avatar: 'https://s.getgems.io/nft/c/62b4421b92e0388d184fc9cd/avatar/domain.png', verified: true, floor: '0.46 GRAM', volume: '2K', change: '-5%', isRedChange: true },
  { rank: 6, name: "Durov's Caps", avatar: 'https://nft.fragment.com/collection/durovscaps.webp', verified: true, floor: '444 GRAM', volume: '1.4K', change: '+49%' },
  { rank: 7, name: 'Uncut Gems', avatar: 'https://s.getgems.io/nft/c/634812d4d8c82eb5183ef0e4/avatar/1666118464.png', verified: true, floor: '10 GRAM', volume: '1.3K', change: null },
  { rank: 8, name: 'Swiss Watches', avatar: 'https://nft.fragment.com/collection/swisswatches.webp', verified: true, floor: '38.98 GRAM', volume: '1.3K', change: '+7%' },
  { rank: 9, name: 'Perfume Bottles', avatar: 'https://nft.fragment.com/collection/perfumebottles.webp', verified: true, floor: '66.83 GRAM', volume: '1K', change: '+1K%' },
  { rank: 10, name: 'Ayanami Plush', avatar: 'https://s.getgems.io/nft/c/6696b01b22e11e3b6245d8b7/avatar/7864010260.png', verified: true, floor: '16 GRAM', volume: '792.7', change: '+839%', subtitle: 'Sticker pack' },
  { rank: 11, name: 'Precious Peaches', avatar: 'https://nft.fragment.com/collection/preciouspeaches.webp', verified: true, floor: '250 GRAM', volume: '731.5', change: '+217%' },
  { rank: 12, name: 'Ayanami Rei', avatar: 'https://s.getgems.io/nft/c/662541b65bb247bc18ce8325/avatar/3257912443.png', verified: true, floor: '43.8 GRAM', volume: '697.2', change: '+600%', subtitle: 'Sticker pack' },
  { rank: 13, name: 'Rare Birds', avatar: 'https://nft.fragment.com/collection/rarebirds.webp', verified: true, floor: '20.38 GRAM', volume: '631', change: '+3K%' },
  { rank: 14, name: 'Chill Flames', avatar: 'https://nft.fragment.com/collection/chillflames.webp', verified: true, floor: '2.5 GRAM', volume: '557', change: '+28%' },
  { rank: 15, name: 'Loot Bags', avatar: 'https://nft.fragment.com/collection/lootbags.webp', verified: true, floor: '99 GRAM', volume: '420.9', change: '-43%', isRedChange: true },
];

export const topGiftsData: RankingItem[] = [
  { rank: 1, name: 'Scared Cats', avatar: 'https://nft.fragment.com/collection/scaredcats.webp', verified: true, floor: '154 GRAM', volume: '2.2K', change: '-35%', isRedChange: true },
  { rank: 2, name: "Durov's Caps", avatar: 'https://nft.fragment.com/collection/durovscaps.webp', verified: true, floor: '444 GRAM', volume: '1.4K', change: '+49%' },
  { rank: 3, name: 'Swiss Watches', avatar: 'https://nft.fragment.com/collection/swisswatches.webp', verified: true, floor: '38.98 GRAM', volume: '1.3K', change: '+7%' },
  { rank: 4, name: 'Perfume Bottles', avatar: 'https://nft.fragment.com/collection/perfumebottles.webp', verified: true, floor: '66.83 GRAM', volume: '1K', change: '+1K%' },
  { rank: 5, name: 'Precious Peaches', avatar: 'https://nft.fragment.com/collection/preciouspeaches.webp', verified: true, floor: '250 GRAM', volume: '731.5', change: '+217%' },
  { rank: 6, name: 'Rare Birds', avatar: 'https://nft.fragment.com/collection/rarebirds.webp', verified: true, floor: '20.38 GRAM', volume: '631', change: '+3K%' },
  { rank: 7, name: 'Chill Flames', avatar: 'https://nft.fragment.com/collection/chillflames.webp', verified: true, floor: '2.5 GRAM', volume: '557', change: '+28%' },
  { rank: 8, name: 'Loot Bags', avatar: 'https://nft.fragment.com/collection/lootbags.webp', verified: true, floor: '99 GRAM', volume: '420.9', change: '-43%', isRedChange: true },
  { rank: 9, name: 'Voodoo Dolls', avatar: 'https://nft.fragment.com/collection/voodoodolls.webp', verified: true, floor: '35 GRAM', volume: '415', change: '-28%', isRedChange: true },
  { rank: 10, name: 'Snoop Doggs', avatar: 'https://nft.fragment.com/collection/snoopdoggs.webp', verified: true, floor: '4.6 GRAM', volume: '387.9', change: '+17%' },
  { rank: 11, name: 'Snoop Cigars', avatar: 'https://nft.fragment.com/collection/snoopcigars.webp', verified: true, floor: '9.76 GRAM', volume: '358.9', change: '+55%' },
  { rank: 12, name: "Khabib's Papakhas", avatar: 'https://nft.fragment.com/collection/khabibspapakhas.webp', verified: true, floor: '18.5 GRAM', volume: '280.3', change: '-25%', isRedChange: true },
  { rank: 13, name: 'Ginger Cookies', avatar: 'https://nft.fragment.com/collection/gingercookies.webp', verified: true, floor: '2.98 GRAM', volume: '266.4', change: '+678%' },
  { rank: 14, name: 'Vice Creams', avatar: 'https://nft.fragment.com/collection/vicecream.webp', verified: true, floor: '2.59 GRAM', volume: '241', change: '-42%', isRedChange: true },
  { rank: 15, name: 'Kissed Frogs', avatar: 'https://nft.fragment.com/collection/kissedfrogs.webp', verified: true, floor: '35.5 GRAM', volume: '235.3', change: '+72%' },
];

export const topStickersData: RankingItem[] = [
  { rank: 1, name: 'Ayanami Plush', avatar: 'https://s.getgems.io/nft/c/6696b01b22e11e3b6245d8b7/avatar/7864010260.png', verified: true, subtitle: 'Sticker pack', floor: '16 GRAM', volume: '792.7', change: '+839%' },
  { rank: 2, name: 'Ayanami Rei', avatar: 'https://s.getgems.io/nft/c/662541b65bb247bc18ce8325/avatar/3257912443.png', verified: true, subtitle: 'Sticker pack', floor: '43.8 GRAM', volume: '697.2', change: '+600%' },
  { rank: 3, name: 'Lambo the Whale', avatar: 'https://s.getgems.io/nft/c/66a6a23a35e4062a42095cc1/avatar/8979326462.png', verified: true, subtitle: 'Lambo', floor: '25 GRAM', volume: '154.8', change: '+519%' },
  { rank: 4, name: 'Genesis VeVenaut', avatar: 'https://s.getgems.io/nft/c/66b0b8c2c842b1007ef11f6c/avatar/7462002517.png', verified: true, subtitle: 'VeVe Stickerverse', floor: '6.2 GRAM', volume: '152', change: '+18%' },
  { rank: 5, name: 'Unstoppable Tribe from ZarGates', avatar: 'https://s.getgems.io/nft/c/666c5d9a044d471df768b417/avatar/1944805727.png', verified: true, subtitle: 'ZarGates', floor: '1.34 GRAM', volume: '86.8', change: '+139%' },
  { rank: 6, name: 'Laffka Market', avatar: 'https://s.getgems.io/nft/c/66a2ab5d49479b0ccb00b5bb/avatar/6078310359.png', verified: true, subtitle: 'Sticker pack', floor: '18 GRAM', volume: '59.1', change: null },
  { rank: 7, name: 'Cosmic Legend', avatar: 'https://s.getgems.io/nft/c/66d5b0c950d9c020f5c15682/avatar/4933923984.png', verified: true, subtitle: 'Sticker pack', floor: 'GRAM', volume: '50', change: null },
  { rank: 8, name: 'ZarGates Scratch Cards', avatar: 'https://s.getgems.io/nft/c/667be8b1111624c94b791de3/avatar/6462174624.png', verified: true, subtitle: 'ZarGates', floor: '0.4 GRAM', volume: '32.5', change: '-64%', isRedChange: true },
  { rank: 9, name: 'Bored Ape Originals', avatar: 'https://s.getgems.io/nft/c/662057d1927e1f1bb58752d5/avatar/3932822998.png', verified: true, subtitle: 'Sticker pack', floor: '21.5 GRAM', volume: '19.5', change: '-3%', isRedChange: true },
  { rank: 10, name: 'Teletubby', avatar: 'https://s.getgems.io/nft/c/66cc735d45084f7bbd74ec6f/avatar/1715457199.png', verified: true, subtitle: 'Sticker pack', floor: '0.78 GRAM', volume: '13.3', change: null },
  { rank: 11, name: 'Viking', avatar: 'https://s.getgems.io/nft/c/6673ebf1de548d88820f1885/avatar/7852445831.png', verified: true, subtitle: 'Sticker pack', floor: '13 GRAM', volume: '13', change: null },
  { rank: 12, name: 'Pengu Valentines', avatar: 'https://s.getgems.io/nft/c/662002f232fb5b81a029cc46/avatar/2952876672.png', verified: true, subtitle: 'Sticker pack', floor: '10.5 GRAM', volume: '8', change: null },
  { rank: 13, name: 'Chimpers x Jarritos', avatar: 'https://s.getgems.io/nft/c/6620f4c02da303fc3e020ad6/avatar/8931102652.png', verified: true, subtitle: 'Sticker pack', floor: '8.4 GRAM', volume: '7.5', change: null },
  { rank: 14, name: 'KEKIUS MAXIMUS', avatar: 'https://s.getgems.io/nft/c/6620f4b3c0762cfcd627f502/avatar/6679549925.png', verified: true, subtitle: 'Sticker pack', floor: '3.85 GRAM', volume: '6.7', change: '+131%' },
  { rank: 15, name: 'Asterix', avatar: 'https://s.getgems.io/nft/c/6620f4b1e52db0e27f12e882/avatar/6064971842.png', verified: true, subtitle: 'Sticker pack', floor: '5 GRAM', volume: '5.4', change: null },
];

export interface LuckyBuyItem {
  id: string;
  name: string;
  collectionName: string;
  image: string;
  multiplier: string;
  price: string;
  originalPrice?: string;
  verified: boolean;
}

export const luckyBuysData: LuckyBuyItem[] = [
  { id: '1', name: 'Pretty Posy #121708', collectionName: 'Pretty Posies', verified: true, image: 'https://s.getgems.io/nft/c/651fcc132a22055620cb25d8/avatar/3716075199.png', multiplier: '2.57X', price: '9.7', originalPrice: '25' },
  { id: '2', name: 'UFC Strike #45622', collectionName: 'UFC Strikes', verified: true, image: 'https://s.getgems.io/nft/c/634812d4d8c82eb5183ef0e4/avatar/1666118464.png', multiplier: '1.13X', price: '17.64', originalPrice: '20' },
  { id: '3', name: 'Victory Medal #57919', collectionName: 'Victory Medals', verified: true, image: 'https://s.getgems.io/nft/c/6696b01b22e11e3b6245d8b7/avatar/7864010260.png', multiplier: '1.77X', price: '16.37', originalPrice: '29' },
  { id: '4', name: 'Victory Medal #48139', collectionName: 'Victory Medals', verified: true, image: 'https://s.getgems.io/nft/c/662541b65bb247bc18ce8325/avatar/3257912443.png', multiplier: '1.41X', price: '21.88', originalPrice: '30.99' },
  { id: '5', name: 'MINEBOX 350157', collectionName: 'GoMining Digital Miners: Release 2', verified: true, image: 'https://s.getgems.io/nft/c/65a37fc3edc101c40212f4db/190/image.png', multiplier: '2.83X', price: '5.64', originalPrice: '16' },
  { id: '6', name: 'Joyful Bundle #62731', collectionName: 'Joyful Bundles', verified: true, image: 'https://s.getgems.io/nft/c/66a6a23a35e4062a42095cc1/avatar/8979326462.png', multiplier: '2.83X', price: '10.58', originalPrice: '30' },
  { id: '7', name: 'Swiss Watch #44111', collectionName: 'Swiss Watches', verified: true, image: 'https://s.getgems.io/nft/c/66b0b8c2c842b1007ef11f6c/avatar/7462002517.png', multiplier: '1.66X', price: '4.77', originalPrice: '7.9' },
  { id: '8', name: 'Pool Float #7', collectionName: 'Pool Floats', verified: true, image: 'https://s.getgems.io/nft/c/666c5d9a044d471df768b417/avatar/1944805727.png', multiplier: '2.83X', price: '5.0', originalPrice: '14' },
  { id: '9', name: 'I Cat #1846', collectionName: 'Cats', verified: true, image: 'https://s.getgems.io/nft/c/66a2ab5d49479b0ccb00b5bb/avatar/6078310359.png', multiplier: '1.63X', price: '98.03', originalPrice: '151.5' },
  { id: '10', name: 'Snoop Cigar #34650', collectionName: 'Snoop Cigars', verified: true, image: 'https://s.getgems.io/nft/c/66d5b0c950d9c020f5c15682/avatar/4933923984.png', multiplier: '1.68X', price: '46.47', originalPrice: '79' },
  { id: '11', name: 'Scared Cat #13882', collectionName: 'Scared Cats', verified: true, image: 'https://s.getgems.io/nft/c/667be8b1111624c94b791de3/avatar/6462174624.png', multiplier: '1.63X', price: '146.82', originalPrice: '240' },
  { id: '12', name: 'Loot Bag #7195', collectionName: 'Loot Bags', verified: true, image: 'https://s.getgems.io/nft/c/662057d1927e1f1bb58752d5/avatar/3932822998.png', multiplier: '2.83X', price: '33.87', originalPrice: '95.99' },
  { id: '13', name: 'verification@tmail.ton', collectionName: 'TON Email Names', verified: true, image: 'https://s.getgems.io/nft/c/66cc735d45084f7bbd74ec6f/avatar/1715457199.png', multiplier: '1.13X', price: '22.05', originalPrice: '25' },
  { id: '14', name: 'Electric Skull #1217', collectionName: 'Electric Skulls', verified: true, image: 'https://s.getgems.io/nft/c/6673ebf1de548d88820f1885/avatar/7852445831.png', multiplier: '2.29X', price: '9.48', originalPrice: '21.79' }
];

export interface AuctionItem {
  id: string;
  name: string;
  collectionName: string;
  collectionAvatar: string;
  verified: boolean;
  image: string;
  bids: number;
  timeLeft: string;
  nextBid: string;
  buyNow?: string;
}

export const auctionsData: AuctionItem[] = [
  { id: '1', name: '@ikeafood', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/ikeafood.webp', bids: 4, timeLeft: '3 hours', nextBid: '5.3' },
  { id: '2', name: '@ukraine80', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/ukraine80.webp', bids: 0, timeLeft: 'Update', nextBid: '4.77' },
  { id: '3', name: '@onlyvtb', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/onlyvtb.webp', bids: 1, timeLeft: '14 hours', nextBid: '5.3' },
  { id: '4', name: 'Chill Flame #406310', collectionName: 'Chill Flames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/chillflames.webp', image: 'https://nft.fragment.com/gift/chillflames-406310.webp', bids: 1, timeLeft: '19 hours', nextBid: '5', buyNow: '2.6' },
  { id: '5', name: '@pdfscan', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/pdfscan.webp', bids: 1, timeLeft: 'Update', nextBid: '499', buyNow: '9' },
  { id: '6', name: '10/10 Edition #1365', collectionName: '10/10 Edition', verified: true, collectionAvatar: 'https://s.getgems.io/nft/c/6696b01b22e11e3b6245d8b7/avatar/7864010260.png', image: 'https://s.getgems.io/nft/c/6594d21dfc6a38096e832d20/191/image.png', bids: 1, timeLeft: '4 hours', nextBid: '5.6' },
  { id: '7', name: '@casino_cards', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/casino_cards.webp', bids: 0, timeLeft: '21 hours', nextBid: '5.4' },
  { id: '8', name: '@iamboyzzz', collectionName: 'Telegram Usernames', verified: true, collectionAvatar: 'https://nft.fragment.com/collection/usernames.webp', image: 'https://nft.fragment.com/username/iamboyzzz.webp', bids: 0, timeLeft: '01:45', nextBid: '5.85' },
];

export interface ExplorerItem {
  id: string;
  name: string;
  verified: boolean;
  avatar: string;
  floor: string;
  image: string;
}

export const explorerData: ExplorerItem[] = [
  { id: '1', name: 'Gemmy', verified: true, avatar: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png', floor: '0.23 GRAM', image: 'https://i.getgems.io/m5o_m-WbN5Zk2YjR_JvF-1-A0lY1ZtOQkZk1Q9S1_0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjNmNDdlMzBkMWZiYTI5YWI0YTNiNzIzL2NvdmVyXzE2Nzc1ODE0ODcucG5n.jpg' },
  { id: '2', name: 'Lost Dogs', verified: true, avatar: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png', floor: '1.78 GRAM', image: 'https://i.getgems.io/9QpZp3-hO3C0yZl_hQk_o_0Oq2_J_t-8sD-y-v6l_n0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjNkY2Y4YjFhYjY4MzkzZTFiMGZiNWU4L2NvdmVyXzE2NzU0NTA4OTkucG5n.jpg' },
  { id: '3', name: 'Gatto | Official NFT storage', verified: true, avatar: 'https://s.getgems.io/nft/c/64cbb0a112e52b2f6ef1e416/avatar/8916301382.png', floor: '0.21 GRAM', image: 'https://i.getgems.io/_uL-G7r_o0rZ_K_8N9N0r_w6R-v3U3R_k8_6H0r_O_0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjRjYmIwYTExMmU1MmIyZjZlZjFlNDE2L2NvdmVyXzE2OTA4MTIwNzEucG5n.jpg' },
  { id: '4', name: 'Getgems Domains', verified: true, avatar: 'https://s.getgems.io/nft/c/62fc48f21e54db68710fa958/avatar/getgems.png', floor: '0.15 GRAM', image: 'https://i.getgems.io/R8aD5D_w5r4r-0S_8T0O-8n1e4A-g8O_w5l_r0X_y_4/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjJmYzQ4ZjIxZTU0ZGI2ODcxMGZhOTU4L2NvdmVyXzE2NjA4Mjg2MjgucG5n.jpg' },
  { id: '5', name: 'Advertise on Getgems', verified: true, avatar: 'https://s.getgems.io/nft/c/65306cd1017e2e3f4336c2e3/avatar/4383121545.png', floor: '15 GRAM', image: 'https://i.getgems.io/oXo_a-M0n3O2k-p3T3_K2_Q-z9U2V5a-k_G_r5R_H_0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjUzMDZjZDEwMTdlMmUzZjQzMzZjMmUzL2NvdmVyXzE2OTc3MTc5ODcucG5n.jpg' },
];

export interface InfoCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link?: string;
}

export const aboutTonData: InfoCardItem[] = [
  { id: '1', title: 'What is Getgems?', description: 'Getgems is an NFT marketplace built on The Open Network blockchain.', image: 'https://getgems.io/assets/about/1.svg' },
  { id: '2', title: 'What is TON?', description: 'TON is a blockchain ecosystem created from the ground up to make digital life easier. If you\'re an NFT artist or a collector, TON is the right choice. This contract is stored on the blockchain...', image: 'https://getgems.io/assets/about/2.svg', link: 'See More' },
  { id: '3', title: 'What is an NFT?', description: 'In general, an NFT, or nonfungible token, is a digital contract, a "marker," that indicates who owns a digital asset and who is its creator. This contract is stored on the blockchain...', image: 'https://getgems.io/assets/about/3.svg', link: 'See More' },
  { id: '4', title: 'What is a crypto wallet?', description: 'Crypto wallets play the same role as regular wallets where you keep cards and cash. But in a crypto wallet, you can store your NFTs and GRAM and use it to send and receive...', image: 'https://getgems.io/assets/about/4.svg', link: 'See More' },
  { id: '5', title: 'How to buy $GRAM?', description: 'You can buy $GRAM with a credit or debit card in the Tonkeeper and MyTonWallet apps, as well as via the P2P Market in Wallet...', image: 'https://getgems.io/assets/about/5.svg', link: 'See More' },
];

export const collections: Collection[] = [
  {
    id: 'col-gemmy',
    name: 'Gemmy',
    slug: 'gemmy',
    description: 'Gemmy is a collection of unique gems on the TON blockchain.',
    image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png',
    banner: 'https://i.getgems.io/m5o_m-WbN5Zk2YjR_JvF-1-A0lY1ZtOQkZk1Q9S1_0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjNmNDdlMzBkMWZiYTI5YWI0YTNiNzIzL2NvdmVyXzE2Nzc1ODE0ODcucG5n.jpg',
    verified: true,
    floorPrice: '0.23 GRAM',
    totalVolume: '12.5K',
    totalItems: 3,
    totalOwners: 2,
    nfts: [],
    category: 'Art',
  },
  {
    id: 'col-dogs',
    name: 'Lost Dogs',
    slug: 'lost-dogs',
    description: 'Lost Dogs NFT collection on TON.',
    image: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png',
    banner: 'https://i.getgems.io/9QpZp3-hO3C0yZl_hQk_o_0Oq2_J_t-8sD-y-v6l_n0/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjNkY2Y4YjFhYjY4MzkzZTFiMGZiNWU4L2NvdmVyXzE2NzU0NTA4OTkucG5n.jpg',
    verified: true,
    floorPrice: '1.78 GRAM',
    totalVolume: '8.2K',
    totalItems: 2,
    totalOwners: 2,
    nfts: [],
    category: 'Art',
  },
  {
    id: 'col-domains',
    name: 'Getgems Domains',
    slug: 'getgems-domains',
    description: 'Getgems TON DNS domains.',
    image: 'https://s.getgems.io/nft/c/62fc48f21e54db68710fa958/avatar/getgems.png',
    banner: 'https://i.getgems.io/R8aD5D_w5r4r-0S_8T0O-8n1e4A-g8O_w5l_r0X_y_4/rs:fill:500:250:1/g:ce/czM6Ly9nZXRnZW1zLXMzL2NvbGxlY3Rpb24vNjJmYzQ4ZjIxZTU0ZGI2ODcxMGZhOTU4L2NvdmVyXzE2NjA4Mjg2MjgucG5n.jpg',
    verified: true,
    floorPrice: '0.15 GRAM',
    totalVolume: '3.1K',
    totalItems: 1,
    totalOwners: 1,
    nfts: [],
    category: 'Domain Names',
  },
];

export const giftTypes: GiftType[] = [
  { name: 'Scared Cats', slug: 'scared-cats', count: 152 },
  { name: 'Durovs Caps', slug: 'durovs-caps', count: 89 },
  { name: 'Chill Flames', slug: 'chill-flames', count: 234 },
  { name: 'Swiss Watches', slug: 'swiss-watches', count: 67 },
];

export const mockNFTs: NFT[] = [
  {
    id: 'nft-1',
    name: 'Gemmy #001',
    description: 'A rare gemstone NFT with stunning visual effects.',
    image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png',
    collection: { id: 'col-gemmy', name: 'Gemmy', image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png', verified: true },
    owner: { id: 'user-1', name: 'CryptoCollector', avatar: 'https://i.pravatar.cc/100?u=1' },
    price: '25.5',
    currency: 'TON',
    isOnSale: true,
    isAuction: false,
    attributes: [
      { traitType: 'Rarity', value: 'Legendary', rarity: 1 },
      { traitType: 'Color', value: 'Blue' },
      { traitType: 'Cut', value: 'Princess' },
    ],
    createdAt: '2025-12-01T10:00:00Z',
    rarity: 'Legendary',
    contractAddress: 'EQCqJZ3tR_zJx7GmQ8w9F0n3kY6H2vB1c4d5e6f7g8h9i0j',
  },
  {
    id: 'nft-2',
    name: 'Gemmy #002',
    description: 'A radiant emerald-cut gem with fiery brilliance.',
    image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png',
    collection: { id: 'col-gemmy', name: 'Gemmy', image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png', verified: true },
    owner: { id: 'user-2', name: 'NFTHunter', avatar: 'https://i.pravatar.cc/100?u=2' },
    isOnSale: false,
    isAuction: false,
    attributes: [
      { traitType: 'Rarity', value: 'Epic', rarity: 2 },
      { traitType: 'Color', value: 'Green' },
      { traitType: 'Cut', value: 'Emerald' },
    ],
    createdAt: '2025-11-15T08:30:00Z',
    rarity: 'Epic',
    contractAddress: 'EQDk8L9mN4oP3qR7sT2uV5wX1yZ6aB0cD3eF4gH5iJ6kL7m',
  },
  {
    id: 'nft-3',
    name: 'Lost Dog #42',
    description: 'A faithful companion lost in the metaverse. Help them find their way home.',
    image: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png',
    collection: { id: 'col-dogs', name: 'Lost Dogs', image: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png', verified: true },
    owner: { id: 'user-1', name: 'CryptoCollector', avatar: 'https://i.pravatar.cc/100?u=1' },
    price: '1.78',
    currency: 'TON',
    isOnSale: true,
    isAuction: true,
    attributes: [
      { traitType: 'Breed', value: 'Shiba Inu' },
      { traitType: 'Color', value: 'Brown' },
      { traitType: 'Accessory', value: 'Bandana' },
    ],
    createdAt: '2025-10-20T14:00:00Z',
    rarity: 'Uncommon',
    contractAddress: 'EQBn1pR4sT7uV9wX2yZ5aC8dE3fG6hI9jL0mN3oP6qR9sT2u',
  },
  {
    id: 'nft-4',
    name: 'Lost Dog #99',
    description: 'This dog has been wandering the blockchain for weeks. Adopt them today!',
    image: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png',
    collection: { id: 'col-dogs', name: 'Lost Dogs', image: 'https://s.getgems.io/nft/c/63dcf8b1ab68393e1b0fb5e8/avatar/7200767220.png', verified: true },
    owner: { id: 'user-3', name: 'BlockchainBuddy', avatar: 'https://i.pravatar.cc/100?u=3' },
    isOnSale: false,
    isAuction: false,
    attributes: [
      { traitType: 'Breed', value: 'Husky' },
      { traitType: 'Color', value: 'White & Grey' },
      { traitType: 'Accessory', value: 'Collar' },
    ],
    createdAt: '2025-09-10T16:45:00Z',
    rarity: 'Common',
    contractAddress: 'EQAsD4fG7hJ0kL3mN6oP9qR2sT5uV8wX1yZ4aC7bE0dF3gH6i',
  },
  {
    id: 'nft-5',
    name: 'getgems.ton',
    description: 'Premium TON DNS domain name.',
    image: 'https://s.getgems.io/nft/c/62fc48f21e54db68710fa958/avatar/getgems.png',
    collection: { id: 'col-domains', name: 'Getgems Domains', image: 'https://s.getgems.io/nft/c/62fc48f21e54db68710fa958/avatar/getgems.png', verified: true },
    owner: { id: 'user-1', name: 'CryptoCollector', avatar: 'https://i.pravatar.cc/100?u=1' },
    price: '150',
    currency: 'TON',
    isOnSale: true,
    isAuction: false,
    attributes: [
      { traitType: 'Length', value: '8' },
      { traitType: 'Type', value: '.ton' },
      { traitType: 'Premium', value: 'Yes' },
    ],
    createdAt: '2025-08-01T09:00:00Z',
    rarity: 'Rare',
  },
  {
    id: 'nft-6',
    name: 'MINEBOX 350157',
    description: 'A GoMining digital miner for earning Bitcoin rewards.',
    image: 'https://s.getgems.io/nft/c/65a37fc3edc101c40212f4db/190/image.png',
    collection: { id: 'col-gemmy', name: 'Gemmy', image: 'https://s.getgems.io/nft/c/63f47e30d1fba29ab4a3b723/avatar/7978000570.png', verified: true },
    owner: { id: 'user-2', name: 'NFTHunter', avatar: 'https://i.pravatar.cc/100?u=2' },
    price: '5.64',
    currency: 'TON',
    isOnSale: true,
    isAuction: false,
    attributes: [
      { traitType: 'Hash Rate', value: '50 TH/s' },
      { traitType: 'Type', value: 'Digital Miner' },
    ],
    createdAt: '2025-07-15T11:20:00Z',
    rarity: 'Common',
    contractAddress: 'EQD9jK2mN5oP8qR1sT4uV7wX0yZ3aB6cD9eF2gH5iJ8kL1nO4',
  },
];

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'CryptoCollector',
    bio: 'Passionate NFT collector on TON blockchain.',
    avatar: 'https://i.pravatar.cc/100?u=1',
    verified: true,
    totalNFTs: 3,
    totalCollections: 2,
    totalVolume: '12.5K',
    collected: [],
    created: [],
    onSale: [],
  },
  {
    id: 'user-2',
    name: 'NFTHunter',
    bio: 'Hunting for rare NFTs across the TON ecosystem.',
    avatar: 'https://i.pravatar.cc/100?u=2',
    verified: false,
    totalNFTs: 2,
    totalCollections: 1,
    totalVolume: '8.2K',
    collected: [],
    created: [],
    onSale: [],
  },
  {
    id: 'user-3',
    name: 'BlockchainBuddy',
    bio: 'Your friendly neighborhood blockchain enthusiast.',
    avatar: 'https://i.pravatar.cc/100?u=3',
    verified: false,
    totalNFTs: 1,
    totalCollections: 0,
    collected: [],
    created: [],
    onSale: [],
  },
];

export const topCollections: TopCollection[] = [];

export const giftItems: GiftNFT[] = [
  {
    "id": "gift_0",
    "name": "Scared Cat #11334",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_1",
    "name": "Timeless Book #4820",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_2",
    "name": "Scared Cat #11332",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_3",
    "name": "Timeless Book #4818",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_4",
    "name": "Scared Cat #11330",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_5",
    "name": "Timeless Book #4816",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_6",
    "name": "Scared Cat #11328",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_7",
    "name": "Timeless Book #4814",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_8",
    "name": "Scared Cat #11326",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_9",
    "name": "Timeless Book #4812",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_10",
    "name": "Scared Cat #11324",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_11",
    "name": "Timeless Book #4810",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_12",
    "name": "Scared Cat #11322",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_13",
    "name": "Timeless Book #4808",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_14",
    "name": "Scared Cat #11320",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_15",
    "name": "Timeless Book #4806",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_16",
    "name": "Scared Cat #11318",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_17",
    "name": "Timeless Book #4804",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_18",
    "name": "Scared Cat #11316",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_19",
    "name": "Timeless Book #4802",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_20",
    "name": "Scared Cat #11314",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_21",
    "name": "Timeless Book #4800",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_22",
    "name": "Scared Cat #11312",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_23",
    "name": "Timeless Book #4798",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_24",
    "name": "Scared Cat #11310",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_25",
    "name": "Timeless Book #4796",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_26",
    "name": "Scared Cat #11308",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_27",
    "name": "Timeless Book #4794",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_28",
    "name": "Scared Cat #11306",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_29",
    "name": "Timeless Book #4792",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_30",
    "name": "Scared Cat #11304",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_31",
    "name": "Timeless Book #4790",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_32",
    "name": "Scared Cat #11302",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_33",
    "name": "Timeless Book #4788",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_34",
    "name": "Scared Cat #11300",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_35",
    "name": "Timeless Book #4786",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_36",
    "name": "Scared Cat #11298",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_37",
    "name": "Timeless Book #4784",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_38",
    "name": "Scared Cat #11296",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_39",
    "name": "Timeless Book #4782",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_40",
    "name": "Scared Cat #11294",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_41",
    "name": "Timeless Book #4780",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_42",
    "name": "Scared Cat #11292",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_43",
    "name": "Timeless Book #4778",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_44",
    "name": "Scared Cat #11290",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_45",
    "name": "Timeless Book #4776",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_46",
    "name": "Scared Cat #11288",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_47",
    "name": "Timeless Book #4774",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_48",
    "name": "Scared Cat #11286",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_49",
    "name": "Timeless Book #4772",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_50",
    "name": "Scared Cat #11284",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_51",
    "name": "Timeless Book #4770",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_52",
    "name": "Scared Cat #11282",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_53",
    "name": "Timeless Book #4768",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_54",
    "name": "Scared Cat #11280",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_55",
    "name": "Timeless Book #4766",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_56",
    "name": "Scared Cat #11278",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_57",
    "name": "Timeless Book #4764",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_58",
    "name": "Scared Cat #11276",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_59",
    "name": "Timeless Book #4762",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_60",
    "name": "Scared Cat #11274",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_61",
    "name": "Timeless Book #4760",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_62",
    "name": "Scared Cat #11272",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_63",
    "name": "Timeless Book #4758",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_64",
    "name": "Scared Cat #11270",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_65",
    "name": "Timeless Book #4756",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_66",
    "name": "Scared Cat #11268",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_67",
    "name": "Timeless Book #4754",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_68",
    "name": "Scared Cat #11266",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_69",
    "name": "Timeless Book #4752",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_70",
    "name": "Scared Cat #11264",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_71",
    "name": "Timeless Book #4750",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_72",
    "name": "Scared Cat #11262",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_73",
    "name": "Timeless Book #4748",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_74",
    "name": "Scared Cat #11260",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_75",
    "name": "Timeless Book #4746",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_76",
    "name": "Scared Cat #11258",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_77",
    "name": "Timeless Book #4744",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_78",
    "name": "Scared Cat #11256",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_79",
    "name": "Timeless Book #4742",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_80",
    "name": "Scared Cat #11254",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_81",
    "name": "Timeless Book #4740",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_82",
    "name": "Scared Cat #11252",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_83",
    "name": "Timeless Book #4738",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_84",
    "name": "Scared Cat #11250",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_85",
    "name": "Timeless Book #4736",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_86",
    "name": "Scared Cat #11248",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_87",
    "name": "Timeless Book #4734",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_88",
    "name": "Scared Cat #11246",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_89",
    "name": "Timeless Book #4732",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_90",
    "name": "Scared Cat #11244",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_91",
    "name": "Timeless Book #4730",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_92",
    "name": "Scared Cat #11242",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_93",
    "name": "Timeless Book #4728",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_94",
    "name": "Scared Cat #11240",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_95",
    "name": "Timeless Book #4726",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_96",
    "name": "Scared Cat #11238",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_97",
    "name": "Timeless Book #4724",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  },
  {
    "id": "gift_98",
    "name": "Scared Cat #11236",
    "image": "https://nft.fragment.com/collection/scared-cats.webp",
    "price": "230",
    "collection": "offchain"
  },
  {
    "id": "gift_99",
    "name": "Timeless Book #4722",
    "image": "https://nft.fragment.com/collection/vicecream.webp",
    "price": "100",
    "collection": "offchain"
  }
];
