import { describe, expect, it } from 'vitest';
import { legal, legalDocs } from './legal';
import { locales } from './i18n';

describe('legal texts', () => {
  for (const locale of locales) {
    for (const doc of legalDocs) {
      it(`${locale}/${doc} has a title and non-empty sections`, () => {
        const text = legal[locale][doc];
        expect(text.title.length).toBeGreaterThan(3);
        expect(text.sections.length).toBeGreaterThanOrEqual(4);
        for (const s of text.sections) {
          expect(s.h.length).toBeGreaterThan(0);
          expect(s.p.length).toBeGreaterThan(0);
        }
      });
    }
  }

  it('every language has the same number of sections per document', () => {
    for (const doc of legalDocs) {
      const counts = locales.map((l) => legal[l][doc].sections.length);
      expect(new Set(counts).size).toBe(1);
    }
  });

  it('names the stored keys in every cookies text', () => {
    for (const l of locales) {
      const all = legal[l].cookies.sections.flatMap((s) => s.p).join(' ');
      expect(all).toContain('rh:theme');
      expect(all).toContain('rh:lang');
      expect(all).toContain('rh:progress');
    }
  });
});
