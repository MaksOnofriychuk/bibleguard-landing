// Renders the share images public/og/<locale>.png (1200×630) from the dev-only page
// src/pages/og-card/[lang].astro. Run it while `npm run dev` is up:
//   node scripts/og.mjs [dev-url]      (default http://127.0.0.1:4321/bibleguard-landing/)
// The file names are the locale in lower case ("pt-br.png"), as Base.astro's og:image expects.
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openPage } from './lib/chrome.mjs';

const locales = ['en', 'uk', 'ru', 'pl', 'de', 'es', 'it', 'pt-br'];
const dev = (process.argv[2] ?? 'http://127.0.0.1:4321/bibleguard-landing/').replace(/\/?$/, '/');
const outDir = fileURLToPath(new URL('../public/og/', import.meta.url));
/** Social networks accept far more, but a small card loads fast in link previews. */
const MAX_BYTES = 300 * 1024;

mkdirSync(outDir, { recursive: true });
const { page, close } = await openPage();
let tooBig = 0;
try {
  await page.size(1200, 630);
  for (const l of locales) {
    await page.open(`${dev}og-card/${l}/`);
    // A missing route renders Astro's 404, which has no card: stop rather than save it.
    if (!(await page.evaluate('!!document.querySelector(".card")'))) throw new Error(`no card at ${dev}og-card/${l}/`);
    // Jump every entry animation (the phone's streak bars, for one) to its end state; a looping one
    // cannot finish, so it is stopped at its start.
    await page.evaluate(`document.getAnimations().forEach((a) => { try { a.finish(); } catch { a.cancel(); } })`);
    const file = `${outDir}${l}.png`;
    await page.screenshot(file);
    const kb = Math.round(statSync(file).size / 1024);
    if (kb * 1024 > MAX_BYTES) tooBig++;
    console.log(`og/${l}.png ${kb} KB`);
  }
} finally {
  await close();
}
if (tooBig) {
  console.error(`${tooBig} image(s) over ${MAX_BYTES / 1024} KB`);
  process.exit(1);
}
