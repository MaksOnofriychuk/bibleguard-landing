export const locales = ['en', 'uk', 'ru', 'pl', 'de', 'es', 'it', 'pt-BR'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  uk: 'Українська',
  ru: 'Русский',
  pl: 'Polski',
  de: 'Deutsch',
  es: 'Español',
  it: 'Italiano',
  'pt-BR': 'Português (Brasil)',
};

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  en: 'en_US', uk: 'uk_UA', ru: 'ru_RU', pl: 'pl_PL', de: 'de_DE', es: 'es_ES', it: 'it_IT', 'pt-BR': 'pt_BR',
};

/** The URL segment of a locale: none for English, lower case otherwise ("pt-br"). */
export const segment = (l: Locale) => (l === defaultLocale ? '' : l.toLowerCase());

export const fromSegment = (seg: string | undefined): Locale | undefined =>
  seg === undefined ? defaultLocale : locales.find((l) => l !== defaultLocale && segment(l) === seg);

export const cyrillic = (l: Locale) => l === 'uk' || l === 'ru';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** The site-relative link of a page in a locale: href('uk', 'privacy') → /bibleguard-landing/uk/privacy/ */
export function href(l: Locale, slug = '') {
  const parts = [segment(l), slug].filter(Boolean);
  return `${base}/${parts.join('/')}${parts.length ? '/' : ''}`;
}

export const pageSlugs = ['privacy', 'terms', 'support', 'delete-account'] as const;
export type PageSlug = (typeof pageSlugs)[number];
