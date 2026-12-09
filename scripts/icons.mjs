// Renders the PNG icons in public/ from the logo mark (src/components/Logo.astro), drawn like the app's
// own icon: the black book with the green ribbon on a white square. The mark fills about 59 % of the
// square, inside the 80 % safe circle, so icon-512.png also serves as the manifest's maskable icon.
//   node scripts/icons.mjs
import { fileURLToPath } from 'node:url';
import { openPage } from './lib/chrome.mjs';

const sizes = { 'apple-touch-icon.png': 180, 'icon-192.png': 192, 'icon-512.png': 512 };
const outDir = fileURLToPath(new URL('../public/', import.meta.url));

// The mark spans x 5.2–34.8 and y 9.8–33.2; a 50-unit square centred on it (20, 21.5) gives the margin.
// The ribbon's outline is cut out of the pages with a mask, as in the app's logo-mark.svg.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -3.5 50 50" width="100%" height="100%">
  <rect x="-5" y="-3.5" width="50" height="50" fill="#ffffff"/>
  <mask id="cut" maskUnits="userSpaceOnUse" x="-5" y="-3.5" width="50" height="50">
    <rect x="-5" y="-3.5" width="50" height="50" fill="#fff"/>
    <path d="M18.8 11.2H21.2V33.2L20 31.6L18.8 33.2V11.2Z" fill="#000" stroke="#000" stroke-width="2"/>
  </mask>
  <g fill="#0a0a0a" mask="url(#cut)">
    <path d="M18.8 12C15.2 10.2 10 9.8 5.2 10.8V28.4C10 27.4 15.2 27.8 18.8 29.6V12Z"/>
    <path d="M21.2 12C24.8 10.2 30 9.8 34.8 10.8V28.4C30 27.4 24.8 27.8 21.2 29.6V12Z"/>
  </g>
  <path d="M18.8 11.2H21.2V33.2L20 31.6L18.8 33.2V11.2Z" fill="#1c3f24"/>
</svg>`;
const html = `<!doctype html><style>html,body{margin:0;height:100%;background:#fff}svg{display:block}</style>${svg}`;

const { page, close } = await openPage();
try {
  for (const [name, px] of Object.entries(sizes)) {
    await page.size(px, px);
    await page.open(`data:text/html;base64,${Buffer.from(html).toString('base64')}`);
    await page.screenshot(`${outDir}${name}`);
    console.log(`${name} ${px}×${px}`);
  }
} finally {
  await close();
}
