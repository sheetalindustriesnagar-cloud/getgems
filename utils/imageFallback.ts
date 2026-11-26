export const FALLBACK_NFT_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300" fill="none">
  <rect width="300" height="300" fill="#F3F5F8" rx="16"/>
  <circle cx="150" cy="150" r="54" fill="#E5E7EB"/>
  <path d="M150 115L178 132V168L150 185L122 168V132L150 115Z" fill="#1D8FE1" fill-opacity="0.9"/>
  <path d="M150 115L178 132L150 150L122 132L150 115Z" fill="#38BDF8"/>
  <path d="M150 150V185L122 168L150 150Z" fill="#0284C7"/>
  <path d="M150 150V185L178 168L150 150Z" fill="#0369A1"/>
</svg>
`)}`;

export function handleImageError(e: React.SyntheticEvent<HTMLImageElement, Event>) {
  const target = e.currentTarget;
  if (target.src !== FALLBACK_NFT_SVG) {
    target.onerror = null;
    target.src = FALLBACK_NFT_SVG;
  }
}
