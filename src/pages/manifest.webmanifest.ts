// The web app manifest. The icons in public/ are rendered by scripts/icons.mjs; icon-512.png keeps the mark
// inside the maskable safe zone, so it serves both purposes.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import en from '../i18n/ui/en.json';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const manifest = {
    name: site.name,
    short_name: site.name,
    description: en.meta.description,
    start_url: base,
    scope: base,
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    icons: [
      { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
