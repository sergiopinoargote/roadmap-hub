import { describe, expect, it } from 'vitest';
import { recommendPaths } from './recommend';

describe('recommendPaths', () => {
  it('new + web + ui puts frontend first', () => {
    expect(
      recommendPaths({ goal: 'web', level: 'new', interest: 'ui' })[0],
    ).toBe('frontend');
  });

  it('never returns more than 4 or duplicates', () => {
    const goals = ['web', 'data-ai', 'infra', 'mobile', 'security'] as const;
    const levels = ['new', 'some', 'experienced'] as const;
    const interests = ['ui', 'apis', 'automation', 'data'] as const;
    for (const goal of goals)
      for (const level of levels)
        for (const interest of interests) {
          const result = recommendPaths({ goal, level, interest });
          expect(result.length).toBeLessThanOrEqual(4);
          expect(new Set(result).size).toBe(result.length);
        }
  });

  it('security goal includes security', () => {
    expect(
      recommendPaths({ goal: 'security', level: 'some', interest: 'apis' }),
    ).toContain('security');
  });
});
