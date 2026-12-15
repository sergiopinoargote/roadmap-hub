---
title: 'Modules'
summary: 'Modules split your code into files that share only what they choose to export. This keeps code organized and reusable.'
resources:
  - type: course
    title: 'Modules'
    url: https://javascript.info/modules
  - type: docs
    title: 'Modules (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
---

## One file, one purpose

With ES modules, each file has its own scope. What you `export` can be imported by other files.

```js
// math.js
export const PI = 3.14159;
export function area(r) {
  return PI * r * r;
}
export default function greet(name) {
  return 'Hello, ' + name;
}

// app.js
import greet, { area, PI } from './math.js';
import * as math from './math.js';

console.log(greet('Ana'), area(2), math.PI);
```

```figure
type: flow
caption: "Sharing code between files."
items:
  - label: "math.js"
    note: "Exports area and PI."
    icon: file
  - label: "import"
    note: "Names what you need."
    icon: code
  - label: "app.js"
    note: "Uses them."
    icon: check
```

```figure
type: compare
caption: "Named or default export?"
columns:
  - title: "Named export"
    items:
      - "export const x"
      - "Imported with { x }"
      - "Many per file"
  - title: "Default export"
    items:
      - "export default"
      - "Imported with any name"
      - "One per file"
```

## Load code when needed

```js
// Load code only when needed
button.addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');
  drawChart();
});
```

In a web page, load your entry file with the `script` tag and the attribute `type="module"`.

## Common mistakes

- Forgetting the file extension in browser imports, such as `./math.js`.
- Mixing up `{ name }` for named imports and plain `name` for default imports.
- Circular imports, where two files import each other.

## Try it yourself

Split a small script into two files: one that exports a `formatPrice` function and one that imports and uses it.
