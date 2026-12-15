import { figureHtml, parseFigure } from './figure';

interface Node {
  type: string;
  lang?: string | null;
  value?: string;
  children?: Node[];
}

/** Turns ```figure blocks in lessons into HTML. A bad block stops the build with a clear message. */
export function remarkFigure() {
  const walk = (node: Node): void => {
    node.children?.forEach((child, i) => {
      if (child.type === 'code' && child.lang === 'figure') {
        try {
          node.children![i] = {
            type: 'html',
            value: figureHtml(parseFigure(child.value ?? '')),
          };
        } catch (error) {
          throw new Error(
            `Invalid figure block: ${error instanceof Error ? error.message : String(error)}`,
          );
        }
      } else {
        walk(child);
      }
    });
  };
  return (tree: Node): void => walk(tree);
}
