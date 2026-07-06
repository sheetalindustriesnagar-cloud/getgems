export interface LocalGift {
  id: string;
  name: string;
  type: string;
  image: string;
}

const typeImageMap: Record<string, string> = {
  'Diamond Ring': '/gits/Diamond Ring 15246.jpg',
  'Input Key': '/gits/Input Key 75896.jpg',
  "Khabib\u2019s Papakha": '/gits/Khabibs Papakha 8872.jpg',
  'Scared Cat': '/gits/Scared Cat 3021.jpg',
  'Small Harvest God': '/gits/Small Harvest God 174.jpg',
  'Snoop Cigar': '/gits/Snoop Cigar 89941.jpg',
  'Swiss Watch': '/gits/Swiss Watch 10523.jpg',
  'Toy Bear': '/gits/Toy Bear 27625.jpg',
  'Victory Medal': '/gits/Victory Medal 24327.jpg',
  'Vintage Cigar': '/gits/Vintage Cigar 5150.jpg',
  'TON Email Name': '/gits/unicorn@tmail.ton.jpg',
  'Anonymous Telegram Number': '/numbers/5041858763454876673.jpg',
};

let gifts: { name: string; type: string }[] = [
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

// Expand each type to target count
function expandType(gifts: { name: string; type: string }[], type: string, label: string, startNum: number, target: number) {
  const existing = gifts.filter(g => g.type === type);
  const needed = target - existing.length;
  if (needed <= 0) return;
  const existingNums = new Set(existing.map(i => { const m = i.name.match(/#(\d+)/); return m ? parseInt(m[1], 10) : -1; }));
  let cursor = startNum;
  while (existing.length + gifts.filter(g => g.type === type).length - existing.length < target) {
    if (!existingNums.has(cursor)) {
      gifts.push({ name: `${label} #${cursor}`, type });
    }
    cursor++;
  }
}
expandType(gifts, 'Diamond Ring', 'Diamond Ring', 15200, 30);
expandType(gifts, 'Input Key', 'Input Key', 75800, 25);
expandType(gifts, 'Khabib\u2019s Papakha', 'Khabib\u2019s Papakha', 8800, 20);
expandType(gifts, 'Scared Cat', 'Scared Cat', 3000, 25);
expandType(gifts, 'Small Harvest God', 'Small Harvest God', 100, 20);
expandType(gifts, 'Snoop Cigar', 'Snoop Cigar', 89800, 30);
expandType(gifts, 'Swiss Watch', 'Swiss Watch', 10500, 30);
expandType(gifts, 'Toy Bear', 'Toy Bear', 7200, 25);
expandType(gifts, 'Victory Medal', 'Victory Medal', 24300, 25);
expandType(gifts, 'Vintage Cigar', 'Vintage Cigar', 500, 45);
// Add more TON email names
gifts.push({ name: 'hello@tmail.ton', type: 'TON Email Name' });
gifts.push({ name: 'support@tmail.ton', type: 'TON Email Name' });
gifts.push({ name: 'nft@tmail.ton', type: 'TON Email Name' });
gifts.push({ name: 'market@tmail.ton', type: 'TON Email Name' });
gifts.push({ name: 'gift@tmail.ton', type: 'TON Email Name' });
gifts.push({ name: 'community@tmail.ton', type: 'TON Email Name' });

let numbers: { name: string; type: string }[] = [
  { name: '#5041858763454876673', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876674', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876675', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876676', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876677', type: 'Anonymous Telegram Number' },
  { name: '#5041858763454876678', type: 'Anonymous Telegram Number' },
];

// Expand numbers to 50 (existing suffixes: 73-78)
const numPrefix = '50418587634548766';
let numSuffix = 79;
while (numbers.length < 50) {
  numbers.push({ name: `#${numPrefix}${numSuffix}`, type: 'Anonymous Telegram Number' });
  numSuffix++;
}

const all = [
  ...gifts.map((f, i) => ({ ...f, id: `g${i}`, folder: 'gits' })),
  ...numbers.map((f, i) => ({ ...f, id: `n${i}`, folder: 'numbers' })),
];

export const localGifts: LocalGift[] = all.map((f) => ({
  id: f.id,
  name: f.name,
  type: f.type,
  image: typeImageMap[f.type] || '',
}));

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

export interface StickerPack {
  id: string;
  name: string;
  image: string;
  count: number;
  gradient: string;
}

export const stickerPacks: StickerPack[] = [
  { id: 'sp0', name: 'Toy Bears', image: '/gits/Toy Bear 27625.jpg', count: 25, gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: 'sp1', name: 'Swiss Watches', image: '/gits/Swiss Watch 15092.jpg', count: 30, gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 'sp2', name: 'Vintage Cigars', image: '/gits/Vintage Cigar 15264.jpg', count: 45, gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 'sp3', name: 'Diamond Rings', image: '/gits/Diamond Ring 15246.jpg', count: 30, gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  { id: 'sp4', name: 'Khabib Style', image: '/gits/Khabibs Papakha 8872.jpg', count: 20, gradient: 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)' },
  { id: 'sp5', name: 'Scared Cats', image: '/gits/Scared Cat 3021.jpg', count: 25, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 'sp6', name: 'Victory Medals', image: '/gits/Victory Medal 24327.jpg', count: 25, gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)' },
  { id: 'sp7', name: 'Input Keys', image: '/gits/Input Key 75896.jpg', count: 25, gradient: 'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)' },
  { id: 'sp8', name: 'Harvest Gods', image: '/gits/Small Harvest God 174.jpg', count: 20, gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' },
  { id: 'sp9', name: 'Snoop Dogs', image: '/gits/Snoop Cigar 89941.jpg', count: 30, gradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)' },
  { id: 'sp10', name: 'TON Mail', image: '/gits/unicorn@tmail.ton.jpg', count: 7, gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
  { id: 'sp11', name: 'Exclusive Cigars', image: '/gits/Vintage Cigar 20978.jpg', count: 20, gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)' },
  { id: 'sp12', name: 'Anonymous Numbers', image: '/numbers/5041858763454876673.jpg', count: 50, gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
];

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
