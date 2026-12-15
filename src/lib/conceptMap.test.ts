import { describe, expect, it } from 'vitest';
import { fit, layoutMap } from './conceptMap';

const sections = [
  {
    title: 'One',
    topics: [
      { id: 'a', title: 'A' },
      { id: 'b', title: 'B' },
      { id: 'c', title: 'C' },
    ],
  },
  { title: 'Two', topics: [{ id: 'd', title: 'D' }] },
];

describe('fit', () => {
  it('keeps short text and shortens long text with an ellipsis', () => {
    expect(fit('short', 10)).toBe('short');
    expect(fit('abcdefghijkl', 8)).toBe('abcdefg…');
    expect(fit('abcdefghijkl', 8).length).toBe(8);
  });
});

describe('layoutMap', () => {
  const map = layoutMap('Root', sections);

  it('puts every topic on its own row, in order, without overlap', () => {
    const topics = map.branches.flatMap((b) => b.topics);
    expect(topics.map((t) => t.id)).toEqual(['a', 'b', 'c', 'd']);
    for (let i = 1; i < topics.length; i += 1) {
      expect(topics[i]!.y - topics[i - 1]!.y).toBeGreaterThanOrEqual(
        map.rowHeight,
      );
    }
  });

  it('centres each section on its topics', () => {
    const first = map.branches[0]!;
    const ys = first.topics.map((t) => t.y);
    expect(first.y).toBe((Math.min(...ys) + Math.max(...ys)) / 2);
  });

  it('centres the root on its sections', () => {
    const ys = map.branches.map((b) => b.y);
    expect(map.root.y).toBe((Math.min(...ys) + Math.max(...ys)) / 2);
  });

  it('draws one link per section and one per topic', () => {
    expect(map.links.length).toBe(2 + 4);
  });

  it('is tall enough for the last row', () => {
    const last = map.branches.flatMap((b) => b.topics).at(-1)!;
    expect(map.height).toBeGreaterThan(last.y + map.rowHeight / 2);
  });
});
