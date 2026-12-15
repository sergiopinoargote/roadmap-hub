import { describe, expect, it } from 'vitest';
import { figureShape, localizeFigure } from './figure';
import type { Figure } from './schemas';

const flow: Figure = {
  type: 'flow',
  caption: 'From A to C',
  items: [{ label: 'A' }, { label: 'B', note: 'middle' }, { label: 'C' }],
};
const compare: Figure = {
  type: 'compare',
  caption: 'Two ways',
  columns: [
    { title: 'One', items: ['a', 'b'] },
    { title: 'Two', items: ['c'] },
  ],
};

describe('figureShape', () => {
  it('describes type and counts', () => {
    expect(figureShape(flow)).toBe('flow:3');
    expect(figureShape(compare)).toBe('compare:2,1');
  });
});

describe('localizeFigure', () => {
  it('returns the English figure when there is no translation', () => {
    expect(localizeFigure(flow, undefined)).toBe(flow);
  });

  it('uses the translation when the shape matches', () => {
    const tr: Figure = {
      ...flow,
      caption: 'De A a C',
      items: [{ label: 'A' }, { label: 'B' }, { label: 'C' }],
    };
    expect(localizeFigure(flow, tr)).toBe(tr);
  });

  it('ignores a translation with a different shape', () => {
    const tr: Figure = {
      type: 'flow',
      caption: 'x',
      items: [{ label: 'A' }, { label: 'B' }],
    };
    expect(localizeFigure(flow, tr)).toBe(flow);
  });

  it('ignores a translation of another type', () => {
    expect(localizeFigure(flow, compare)).toBe(flow);
  });

  it('returns nothing when English has no figure', () => {
    expect(localizeFigure(undefined, flow)).toBeUndefined();
  });
});
