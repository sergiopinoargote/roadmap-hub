import { describe, expect, it } from 'vitest';
import { filterRoadmaps } from './search';

const items = [
  {
    slug: 'frontend',
    title: 'Frontend',
    description: 'HTML, CSS and browsers',
    category: 'web',
  },
  {
    slug: 'devops',
    title: 'DevOps',
    description: 'Ship and run software',
    category: 'infrastructure',
  },
];

describe('filterRoadmaps', () => {
  it('matches title and description case-insensitively', () => {
    expect(filterRoadmaps(items, '  FRONT ', 'all').map((i) => i.slug)).toEqual(
      ['frontend'],
    );
    expect(
      filterRoadmaps(items, 'run software', 'all').map((i) => i.slug),
    ).toEqual(['devops']);
  });

  it('category filter narrows', () => {
    expect(
      filterRoadmaps(items, '', 'infrastructure').map((i) => i.slug),
    ).toEqual(['devops']);
  });

  it('blank query returns all in category', () => {
    expect(filterRoadmaps(items, '   ', 'all')).toHaveLength(2);
  });

  it('no match returns []', () => {
    expect(filterRoadmaps(items, 'cobol', 'all')).toEqual([]);
  });
});
