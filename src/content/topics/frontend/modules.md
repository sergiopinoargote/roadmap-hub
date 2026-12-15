---
title: 'ES modules'
summary: 'Modules split JavaScript code into small files. Each file exports what it shares and imports what it needs.'
resources:
  - type: docs
    title: 'JavaScript modules (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
  - type: course
    title: 'Modules'
    url: https://javascript.info/modules
---

## One big file is hard

When all your code lives in one file, it gets long and messy. **Modules** let you split it into small files, each with one job, and connect them with `export` and `import`.

```figure
type: flow
caption: "One file shares, another file uses."
items:
  - label: math.js
    note: Defines and exports functions.
    icon: file
  - label: export
    note: Makes a function public.
    icon: box
  - label: import
    note: Brings it into another file.
    icon: code
  - label: main.js
    note: Uses the function.
    icon: check
```

## Export from one file

```js
// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14159;
```

## Import in another file

```js
// main.js
import { add, PI } from './math.js';

console.log(add(2, 3)); // 5
console.log(PI);        // 3.14159
```

The path starts with `./` for a file in the same folder.

## Default export

A file can have one main thing to share.

```js
// greet.js
export default function greet(name) {
  return 'Hello, ' + name;
}
```

```js
// main.js
import greet from './greet.js';   // no curly braces

console.log(greet('Ana'));
```

```figure
type: compare
caption: "Two kinds of export."
columns:
  - title: Named export
    items:
      - export function add() {}
      - import { add } from './math.js'
      - Many per file
  - title: Default export
    items:
      - export default greet
      - import greet from './greet.js'
      - One per file
```

## Use modules in the browser

Add `type="module"` to the `script` tag that loads your file, for example with `src="main.js"`.

With `type="module"`, the browser understands `import` and `export`. Module code is also private by default: variables do not leak to other files.

## Common mistakes

- Forgetting `.js` in the path when importing in the browser.
- Using curly braces for a default import, or leaving them out for a named import.
- Opening the page by double-clicking the file. Modules need a local server, such as the one Vite gives you.

## Try it yourself

Create `utils.js` with two exported functions and import both into `main.js`. Load `main.js` with `type="module"` using a local server.
