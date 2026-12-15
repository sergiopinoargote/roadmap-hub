import { defaultLocale, locales, type Locale } from './i18n';

/** One entry per language for pages with no other params. English has no URL prefix. */
export function localeStaticPaths() {
  return locales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale },
  }));
}

/** Every language × every slug, for pages like /roadmaps/[slug]. */
export function localizedPaths<K extends string, P extends object>(
  key: K,
  items: { id: string; props: P }[],
) {
  return locales.flatMap((locale: Locale) =>
    items.map((item) => ({
      params: {
        locale: locale === defaultLocale ? undefined : locale,
        [key]: item.id,
      } as { locale: string | undefined } & Record<K, string>,
      props: { locale, ...item.props },
    })),
  );
}
