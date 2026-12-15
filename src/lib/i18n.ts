export const locales = ['en', 'es', 'it'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  it: 'Italiano',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

function firstSegment(pathname: string): string {
  return pathname.split('/')[1] ?? '';
}

export function localeFromPath(pathname: string): Locale {
  const first = firstSegment(pathname);
  return isLocale(first) && first !== defaultLocale ? first : defaultLocale;
}

export function stripLocale(pathname: string): string {
  const first = firstSegment(pathname);
  if (!isLocale(first) || first === defaultLocale) return pathname;
  const rest = pathname.slice(first.length + 1);
  return rest === '' ? '/' : rest;
}

/** `path` starts with "/" and may carry a #hash or ?query. */
export function localePath(locale: Locale, path: string): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

export function switchLocale(pathname: string, target: Locale): string {
  return localePath(target, stripLocale(pathname));
}

/** Client side only: the language of the page that is open. */
export function pageLocale(): Locale {
  const lang = document.documentElement.lang;
  return isLocale(lang) ? lang : defaultLocale;
}

export const LANG_KEY = 'rh:lang';
