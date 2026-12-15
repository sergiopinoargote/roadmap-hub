import { parse as parseYaml } from 'yaml';
import { figureSchema, type Figure, type figureIcons } from './schemas';

type Icon = (typeof figureIcons)[number];

/** Type plus counts. Every language must draw the same figure shapes, in the same order. */
export function figureShape(f: Figure): string {
  return f.type === 'compare'
    ? `compare:${f.columns.map((c) => c.items.length).join(',')}`
    : `${f.type}:${f.items.length}`;
}

const FENCE = /^```figure[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;

/** The raw YAML of every ```figure block in a lesson, in order. */
export function extractFigureBlocks(markdown: string): string[] {
  return [...markdown.matchAll(FENCE)].map((m) => m[1] ?? '');
}

export function parseFigure(yamlText: string): Figure {
  return figureSchema.parse(parseYaml(yamlText));
}

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Simple outline icons on a 48x48 grid, drawn with the current text colour.
const icons: Record<Icon, string> = {
  file: '<path d="M12 6h17l9 9v27H12z"/><path d="M29 6v9h9"/><path d="M18 24h14M18 30h14M18 36h9"/>',
  gear: '<circle cx="24" cy="24" r="6"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
  browser:
    '<rect x="5" y="9" width="38" height="30" rx="3"/><path d="M5 17h38"/><circle cx="11" cy="13" r="1"/><circle cx="16" cy="13" r="1"/>',
  server:
    '<rect x="8" y="8" width="32" height="12" rx="2"/><rect x="8" y="28" width="32" height="12" rx="2"/><circle cx="15" cy="14" r="1.2"/><circle cx="15" cy="34" r="1.2"/><path d="M24 20v8"/>',
  terminal:
    '<rect x="5" y="8" width="38" height="32" rx="3"/><path d="M12 18l7 6-7 6M24 32h10"/>',
  database:
    '<ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 3 6 5 14 5s14-2 14-5V12"/><path d="M10 24c0 3 6 5 14 5s14-2 14-5"/>',
  lock: '<rect x="10" y="21" width="28" height="20" rx="3"/><path d="M16 21v-6a8 8 0 0116 0v6"/><circle cx="24" cy="31" r="2"/>',
  globe:
    '<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c-7 8-7 26 0 34M24 7c7 8 7 26 0 34"/>',
  cloud: '<path d="M14 36a9 9 0 010-18 12 12 0 0123 3 7.5 7.5 0 01-1 15z"/>',
  code: '<path d="M17 14L7 24l10 10M31 14l10 10-10 10M27 9l-6 30"/>',
  user: '<circle cx="24" cy="16" r="8"/><path d="M8 41c1-9 8-14 16-14s15 5 16 14"/>',
  box: '<path d="M24 5l16 8v20l-16 8-16-8V13z"/><path d="M8 13l16 8 16-8M24 21v20"/>',
  check: '<circle cx="24" cy="24" r="17"/><path d="M15 25l6 6 12-13"/>',
  warning: '<path d="M24 6L43 40H5z"/><path d="M24 18v11M24 34v1"/>',
  phone:
    '<rect x="14" y="5" width="20" height="38" rx="4"/><path d="M21 38h6"/>',
};

const icon = (name: Icon | undefined): string =>
  name
    ? `<svg class="fig-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${icons[name]}</svg>`
    : '';

/** The figure as HTML. All text is escaped; there are no inline styles, so the Content-Security-Policy stays strict. */
export function figureHtml(f: Figure): string {
  const caption = `<figcaption>${escapeHtml(f.caption)}</figcaption>`;
  if (f.type === 'compare') {
    const cols = f.columns
      .map(
        (c) =>
          `<div class="fig-col"><h3>${escapeHtml(c.title)}</h3><ul>${c.items
            .map((i) => `<li>${escapeHtml(i)}</li>`)
            .join('')}</ul></div>`,
      )
      .join('');
    return `<figure class="fig fig-compare"><div class="fig-cols">${cols}</div>${caption}</figure>`;
  }
  const items = f.items
    .map(
      (i) =>
        `<li>${icon(i.icon)}<strong>${escapeHtml(i.label)}</strong>${
          i.note ? `<span>${escapeHtml(i.note)}</span>` : ''
        }</li>`,
    )
    .join('');
  return `<figure class="fig fig-${f.type}"><ol class="fig-steps">${items}</ol>${caption}</figure>`;
}
