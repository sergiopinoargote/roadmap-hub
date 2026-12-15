import { describe, expect, it } from 'vitest';
import {
  extractFigureBlocks,
  figureHtml,
  figureShape,
  parseFigure,
} from './figure';
import { remarkFigure } from './remark-figure';

const flowYaml = `type: flow
caption: From A to C
items:
  - label: A
    icon: file
  - label: B <b>
    note: middle & more
  - label: C`;

describe('figures', () => {
  it('finds figure blocks in order and ignores other code', () => {
    const md =
      'Text\n\n```figure\n' +
      flowYaml +
      '\n```\n\n```js\nlet x;\n```\n\n```figure\ntype: layers\ncaption: x\nitems:\n  - label: a\n  - label: b\n```\n';
    const blocks = extractFigureBlocks(md);
    expect(blocks).toHaveLength(2);
    expect(parseFigure(blocks[1]!).type).toBe('layers');
  });

  it('describes type and counts', () => {
    expect(figureShape(parseFigure(flowYaml))).toBe('flow:3');
    const cmp = parseFigure(
      'type: compare\ncaption: c\ncolumns:\n  - title: A\n    items: [a, b]\n  - title: B\n    items: [c]',
    );
    expect(figureShape(cmp)).toBe('compare:2,1');
  });

  it('rejects an unknown icon, too few items and a missing caption', () => {
    expect(() =>
      parseFigure(
        'type: flow\ncaption: x\nitems:\n  - label: a\n    icon: nope\n  - label: b',
      ),
    ).toThrow();
    expect(() =>
      parseFigure('type: flow\ncaption: x\nitems:\n  - label: a'),
    ).toThrow();
    expect(() =>
      parseFigure('type: flow\nitems:\n  - label: a\n  - label: b'),
    ).toThrow();
  });

  it('draws an icon and escapes all text', () => {
    const html = figureHtml(parseFigure(flowYaml));
    expect(html).toContain('class="fig fig-flow"');
    expect(html).toContain('<svg class="fig-icon"');
    expect(html).toContain('B &lt;b&gt;');
    expect(html).toContain('middle &amp; more');
    expect(html).not.toContain('<b>');
    expect(html).not.toContain('style=');
  });

  it('the remark plugin swaps a figure block for HTML and leaves other code alone', () => {
    const tree = {
      type: 'root',
      children: [
        { type: 'code', lang: 'figure', value: flowYaml },
        { type: 'code', lang: 'js', value: 'let x;' },
      ],
    };
    remarkFigure()(tree);
    expect(tree.children[0]!.type).toBe('html');
    expect(tree.children[1]!.type).toBe('code');
  });

  it('the remark plugin stops the build on an invalid figure', () => {
    const tree = {
      type: 'root',
      children: [{ type: 'code', lang: 'figure', value: 'type: flow' }],
    };
    expect(() => remarkFigure()(tree)).toThrow(/Invalid figure block/);
  });
});
