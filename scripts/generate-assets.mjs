// Generates raster brand assets from original SVG art. Run: node scripts/generate-assets.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const icon = readFileSync('public/favicon.svg');
for (const [file, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await sharp(icon, { density: 600 }).resize(size, size).png().toFile(`public/${file}`);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><radialGradient id="a" cx="85%" cy="0%" r="70%"><stop offset="0" stop-color="#F5B942" stop-opacity=".35"/><stop offset="1" stop-color="#F5B942" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="0%" cy="40%" r="60%"><stop offset="0" stop-color="#4F46E5" stop-opacity=".35"/><stop offset="1" stop-color="#4F46E5" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#080C16"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
<g transform="translate(80 90) scale(2.2)"><rect width="48" height="48" rx="12" fill="#101725"/><path d="M6 30 22 12l2 8-8 10z" fill="#F5B942"/><path d="M42 30 26 12l-2 8 8 10z" fill="#F5B942"/><path d="m14 34 10-12 10 12-10 6z" fill="#E5A72F"/></g>
<text x="210" y="150" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="800" fill="#F8FAFC">Eagle TV</text>
<text x="212" y="185" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="6" fill="#F5B942">AUSTRALIA</text>
<text x="80" y="360" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" fill="#F8FAFC">Your Favourite Entertainment.</text>
<text x="80" y="450" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" fill="#F5B942">Closer to Home.</text>
<text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#94A3B8">Multilingual entertainment &amp; flexible plans for Australia</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 82, mozjpeg: true }).toFile('public/og-image.jpg');
console.log('assets generated');
