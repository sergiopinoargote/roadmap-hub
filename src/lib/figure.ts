import type { Figure } from './schemas';

/** Type plus counts. A translation may only replace a figure that has the same shape. */
export function figureShape(f: Figure): string {
  return f.type === 'compare'
    ? `compare:${f.columns.map((c) => c.items.length).join(',')}`
    : `${f.type}:${f.items.length}`;
}

export function localizeFigure(
  base: Figure | undefined,
  tr: Figure | undefined,
): Figure | undefined {
  if (!base || !tr) return base;
  return figureShape(base) === figureShape(tr) ? tr : base;
}
