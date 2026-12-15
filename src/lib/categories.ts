import type { Locale } from './i18n';
import type { Roadmap } from './schemas';
import { t, type UiKey } from './ui';

export type Category = Roadmap['category'];

export function categoryLabel(locale: Locale, category: Category): string {
  return t(locale, `cat.${category}` as UiKey);
}

export function topicCount(roadmap: Roadmap): number {
  return roadmap.sections.reduce(
    (sum, section) => sum + section.topics.length,
    0,
  );
}
