import { getAllOffers } from '@/lib/offer-store';
import { getAllSellers } from '@/lib/seller-store';
import { getAllAccess } from '@/lib/access-store';

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function daysAgo(dateStr: string): number {
  const ms = Date.now() - new Date(dateStr).getTime();
  return Math.floor(ms / 86400000);
}

export async function getOfferStatsText(): Promise<string> {
  const offers = await getAllOffers();

  const total = offers.length;
  const pending = offers.filter(o => o.status === 'pending').length;
  const completed = offers.filter(o => o.status === 'completed').length;
  const expired = offers.filter(o => o.status === 'expired').length;

  const now = new Date();
  const today = offers.filter(o => daysAgo(o.createdAt) === 0).length;
  const thisWeek = offers.filter(o => daysAgo(o.createdAt) < 7).length;
  const thisMonth = offers.filter(o => daysAgo(o.createdAt) < 30).length;

  const prices = offers.map(o => o.price).filter(p => p > 0);
  const avgPrice = prices.length > 0 ? prices.reduce((a, b) => a + b, 0) / prices.length : 0;
  const highestPrice = prices.length > 0 ? Math.max(...prices) : 0;

  const sellerCounts = new Map<string, number>();
  for (const o of offers) {
    sellerCounts.set(o.sellerUsername, (sellerCounts.get(o.sellerUsername) || 0) + 1);
  }
  const topSeller = [...sellerCounts.entries()].sort((a, b) => b[1] - a[1])[0];

  const last5 = offers.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  const lines = [
    '<b>📦 Offer Statistics</b>',
    '',
    `<b>Total:</b> ${total}`,
    `<b>Pending:</b> ${pending}  |  <b>Completed:</b> ${completed}  |  <b>Expired:</b> ${expired}`,
    '',
    `<b>Created today:</b> ${today}`,
    `<b>This week:</b> ${thisWeek}`,
    `<b>This month:</b> ${thisMonth}`,
    '',
    `<b>Average price:</b> ${avgPrice.toFixed(1)} Gram ( ex. Ton )`,
    `<b>Highest price:</b> ${highestPrice} Gram ( ex. Ton )`,
    topSeller ? `<b>Top seller:</b> @${escapeHtml(topSeller[0])} (${topSeller[1]} offers)` : '',
    '',
    '<b>Last 5 offers:</b>',
    ...last5.map((o, i) => `  ${i + 1}. @${escapeHtml(o.sellerUsername)} \u2014 ${o.price} Gram ( ex. Ton ) \u2014 ${o.status}`),
  ];

  return lines.filter(Boolean).join('\n');
}

export async function getSellerStatsText(): Promise<string> {
  const sellers = await getAllSellers();
  const offers = await getAllOffers();

  const activeSellers = new Set(offers.map(o => o.sellerUsername));
  const sellersWithOffers = sellers.filter(s => activeSellers.has(s.username)).length;

  const lines = [
    '<b>👤 Seller Statistics</b>',
    '',
    `<b>Registered sellers:</b> ${sellers.length}`,
    `<b>Sellers with offers:</b> ${sellersWithOffers}`,
    `<b>Unique sellers in offers:</b> ${activeSellers.size}`,
    '',
    '<b>All registered:</b>',
    ...sellers.map(s => `  \u2022 @${escapeHtml(s.username)} \u2014 ${s.offers.length} offers`),
  ];

  return lines.join('\n');
}

export async function getRevenueStatsText(): Promise<string> {
  const offers = await getAllOffers();

  const allPrices = offers.map(o => o.price);
  const completedPrices = offers.filter(o => o.status === 'completed').map(o => o.price);

  const totalVolume = allPrices.reduce((a, b) => a + b, 0);
  const completedVolume = completedPrices.reduce((a, b) => a + b, 0);
  const pendingVolume = offers.filter(o => o.status === 'pending').reduce((a, o) => a + o.price, 0);

  const nonZero = allPrices.filter(p => p > 0);
  const avgPrice = nonZero.length > 0 ? nonZero.reduce((a, b) => a + b, 0) / nonZero.length : 0;
  const highest = nonZero.length > 0 ? Math.max(...nonZero) : 0;
  const lowest = nonZero.length > 0 ? Math.min(...nonZero) : 0;

  const lines = [
    '<b>💰 Revenue Statistics</b>',
    '',
    `<b>Total volume:</b> ${totalVolume} Gram ( ex. Ton )`,
    `<b>Completed volume:</b> ${completedVolume} Gram ( ex. Ton )`,
    `<b>Pending volume:</b> ${pendingVolume} Gram ( ex. Ton )`,
    '',
    `<b>Average price:</b> ${avgPrice.toFixed(1)} Gram ( ex. Ton )`,
    `<b>Highest offer:</b> ${highest} Gram ( ex. Ton )`,
    `<b>Lowest offer:</b> ${lowest} Gram ( ex. Ton )`,
  ];

  return lines.join('\n');
}

export async function getFullStatsText(): Promise<string> {
  const offerStats = await getOfferStatsText();
  const sellerStats = await getSellerStatsText();
  const revenueStats = await getRevenueStatsText();

  const access = await getAllAccess();
  const accessLine = `<b>🔑 Granted access:</b> ${access.length} user${access.length !== 1 ? 's' : ''}`;

  return [
    '<b>📊 SYSTEM STATISTICS</b>',
    '',
    offerStats,
    '',
    '─────────────',
    '',
    sellerStats,
    '',
    '─────────────',
    '',
    revenueStats,
    '',
    '─────────────',
    '',
    accessLine,
  ].join('\n');
}
