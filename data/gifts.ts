export interface LocalGift {
  id: string;
  name: string;
  type: string;
  image: string;
}

const gifts: { name: string; type: string }[] = [
  { name: 'Diamond Ring #15246', type: 'Diamond Ring' },
  { name: 'Input Key #75896', type: 'Input Key' },
  { name: 'Khabib\u2019s Papakha #8872', type: 'Khabib\u2019s Papakha' },
  { name: 'Scared Cat #3021', type: 'Scared Cat' },
  { name: 'Small Harvest God #174', type: 'Small Harvest God' },
  { name: 'Snoop Cigar #89941', type: 'Snoop Cigar' },
  { name: 'Swiss Watch #10523', type: 'Swiss Watch' },
  { name: 'Swiss Watch #13612', type: 'Swiss Watch' },
  { name: 'Swiss Watch #15092', type: 'Swiss Watch' },
  { name: 'Toy Bear #27625', type: 'Toy Bear' },
  { name: 'Toy Bear #7217', type: 'Toy Bear' },
  { name: 'Victory Medal #24327', type: 'Victory Medal' },
  { name: 'Vintage Cigar #15264', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #16776', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #16966', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #20978', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #26509', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #5150', type: 'Vintage Cigar' },
  { name: 'Vintage Cigar #670', type: 'Vintage Cigar' },
  { name: 'unicorn@tmail.ton', type: 'TON Email Name' },
];

const numbers: { name: string; type: string }[] = [
  { name: '#5041858763454876673', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876674', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876675', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876676', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876677', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876678', type: 'Anonymous Telegram Number' },
];

const all = [
  ...gifts.map((f, i) => ({ ...f, id: `g${i}`, folder: 'gits' })),
  ...numbers.map((f, i) => ({ ...f, id: `n${i}`, folder: 'numbers' })),
];

export const featuredImages: LocalGift[] = [
  { id: 'f0', name: 'Featured #6656', type: 'Featured', image: '/featured/5041858763454876656.jpg' },
  { id: 'f1', name: 'Featured #6657', type: 'Featured', image: '/featured/5041858763454876657.jpg' },
  { id: 'f2', name: 'Featured #6658', type: 'Featured', image: '/featured/5041858763454876658.jpg' },
];

export const aboutImages: LocalGift[] = [
  { id: 'a0', name: 'About #6659', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876659.jpg' },
  { id: 'a1', name: 'About #6660', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876660.jpg' },
  { id: 'a2', name: 'About #6661', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876661.jpg' },
  { id: 'a3', name: 'About #6662', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876662.jpg' },
  { id: 'a4', name: 'About #6663', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876663.jpg' },
  { id: 'a5', name: 'About #6664', type: 'About TON NFT', image: '/about-ton-nft/5041858763454876664.jpg' },
];

export const explorerImages: LocalGift[] = [
  { id: 'e0', name: 'Gemmy', type: 'Explorer', image: '/explorer/232.jpg' },
  { id: 'e1', name: 'Explorer #4876666', type: 'Explorer', image: '/explorer/5041858763454876666.jpg' },
  { id: 'e2', name: 'Explorer #4876667', type: 'Explorer', image: '/explorer/5041858763454876667.jpg' },
  { id: 'e3', name: 'Explorer #4876668', type: 'Explorer', image: '/explorer/5041858763454876668.jpg' },
  { id: 'e4', name: 'Explorer #4876669', type: 'Explorer', image: '/explorer/5041858763454876669.jpg' },
];

export const localGifts: LocalGift[] = all.map((f) => ({
  id: f.id,
  name: f.name,
  type: f.type,
  image: `/${f.folder}/${f.name.replace(/#/g, '').replace(/\u2019/g, "'").trim()}.jpg`,
}));

/** Fisher-Yates shuffle that avoids consecutive same-type items. */
export function shuffleGifts(items: LocalGift[]): LocalGift[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].type === arr[i - 1].type) {
      const swap = arr.find((_, k) => k > i && arr[k].type !== arr[i].type);
      if (swap) {
        const idx = arr.indexOf(swap);
        [arr[i], arr[idx]] = [arr[idx], arr[i]];
      }
    }
  }
  return arr;
}
