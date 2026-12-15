import { defineConfig } from 'astro/config';
import { remarkFigure } from './src/lib/remark-figure';

export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
  // Shiki writes inline styles, which the Content-Security-Policy below would block.
  markdown: { syntaxHighlight: false, remarkPlugins: [remarkFigure] },
  security: {
    // Astro adds a <meta> policy with hashes for its own scripts and styles on every page.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
});
