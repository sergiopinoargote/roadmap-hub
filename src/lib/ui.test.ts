import { describe, expect, it } from 'vitest';
import { t, ui } from './ui';

const placeholders = (s: string): string[] => (s.match(/\{\w+\}/g) ?? []).sort();

describe('ui strings', () => {
  it('has the same keys in every language', () => {
    const keys = Object.keys(ui.en).sort();
    expect(Object.keys(ui.es).sort()).toEqual(keys);
    expect(Object.keys(ui.it).sort()).toEqual(keys);
  });

  it('keeps the same {placeholders} in every translation', () => {
    for (const key of Object.keys(ui.en) as (keyof typeof ui.en)[]) {
      expect(placeholders(ui.es[key]), `es ${key}`).toEqual(placeholders(ui.en[key]));
      expect(placeholders(ui.it[key]), `it ${key}`).toEqual(placeholders(ui.en[key]));
    }
  });

  it('has no empty strings', () => {
    for (const lang of ['en', 'es', 'it'] as const) {
      for (const [key, value] of Object.entries(ui[lang])) {
        expect(value.trim(), `${lang} ${key}`).not.toBe('');
      }
    }
  });

  it('fills placeholders', () => {
    expect(t('en', 'card.topics', { n: 12 })).toBe('12 topics');
    expect(t('es', 'card.topics', { n: 12 })).toContain('12');
  });
});
