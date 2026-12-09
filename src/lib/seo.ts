// Which language versions of a page are real, and so offered to search engines.
// A page that falls back to English (no translation yet) or is a draft is still served, but it is
// left out of hreflang and the sitemap, and points its canonical at the English page, so search
// engines never index the same English text under eight URLs.
import { getCollection } from 'astro:content';
import { defaultLocale, locales, href, pageSlugs, type Locale } from '../i18n/config';
import { hasUI } from '../i18n';

/** Flip to true once Max approves the legal texts (KB D-2026-11-21-16): drafts then become indexable. */
export const INDEX_DRAFTS = false;

/** The content collection id of a page in a locale ("pt-br/privacy"). */
export const pageId = (l: Locale, slug: string) => `${l.toLowerCase()}/${slug}`;

/** The locales whose home page has its own strings. */
export const homeLocales = (): Locale[] => locales.filter(hasUI);

/** The locales with their own, indexable version of a legal page. */
export async function legalLocales(slug: string): Promise<Locale[]> {
  const entries = await getCollection('pages');
  return locales.filter((l) => {
    const e = entries.find((x) => x.id === pageId(l, slug));
    return e && (INDEX_DRAFTS || !e.data.draft);
  });
}

/** Every indexable page with its language versions, for the sitemap. */
export async function indexablePages(): Promise<{ slug: string; locales: Locale[] }[]> {
  const out = [{ slug: '', locales: homeLocales() }];
  for (const slug of pageSlugs) out.push({ slug, locales: await legalLocales(slug) });
  return out.filter((p) => p.locales.length > 0);
}

/** An absolute URL on the site, from a site-relative path that already holds the base. */
export const abs = (path: string, site: URL | undefined) => new URL(path, site ?? 'https://example.invalid').href;

/** The x-default target: the English page when it is indexable, otherwise the first indexable one. */
export const xDefault = (slug: string, ls: Locale[]) => href(ls.includes(defaultLocale) ? defaultLocale : ls[0], slug);
