// sitemap.xml: every indexable page in every language that has its own version, each with its
// hreflang alternates (see src/lib/seo.ts for what counts as indexable).
import type { APIRoute } from 'astro';
import { href } from '../i18n/config';
import { abs, indexablePages, xDefault } from '../lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const pages = await indexablePages();
  const urls = pages.flatMap(({ slug, locales }) =>
    locales.map((l) => {
      const links = [
        ...locales.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${esc(abs(href(a, slug), site))}"/>`),
        `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(xDefault(slug, locales), site))}"/>`,
      ];
      return `  <url>\n    <loc>${esc(abs(href(l, slug), site))}</loc>\n    ${links.join('\n    ')}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
