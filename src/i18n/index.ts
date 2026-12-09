import en from './ui/en.json';
import { defaultLocale, type Locale } from './config';

export type UI = typeof en;

const files = import.meta.glob<{ default: Partial<UI> }>('./ui/*.json', { eager: true });

function merge<T>(base: T, over: unknown): T {
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((b, i) => merge(b, over[i])) as T;
  }
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (over && typeof over === 'object') {
      for (const k of Object.keys(out)) out[k] = merge(out[k], (over as Record<string, unknown>)[k]);
    }
    return out as T;
  }
  return (typeof over === typeof base && over !== '' ? over : base) as T;
}

/** The landing's strings in a locale; a key a translation lacks falls back to English. */
export function useUI(l: Locale): UI {
  if (l === defaultLocale) return en;
  const own = files[`./ui/${l}.json`]?.default;
  return own ? merge(en, own) : en;
}

/** Whether a locale has its own UI strings yet; until then its pages show English and are not offered to search engines. */
export const hasUI = (l: Locale) => l === defaultLocale || Boolean(files[`./ui/${l}.json`]);

export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
