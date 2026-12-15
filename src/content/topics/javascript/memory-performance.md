---
title: 'Memory and performance'
summary: 'JavaScript cleans memory for you, but you can still leak it or make code slow. Learn the usual causes and simple fixes.'
resources:
  - type: docs
    title: 'Memory management (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management
  - type: docs
    title: 'Chrome DevTools'
    url: https://developer.chrome.com/docs/devtools
---

## How memory is cleaned

JavaScript has a **garbage collector**. It removes values that nothing can reach any more. A leak happens when something still points to data you no longer need.

```figure
type: flow
caption: "When memory is freed."
items:
  - label: "Value created"
    note: "You use it."
    icon: box
  - label: "Nothing points to it"
    note: "Unreachable."
    icon: warning
  - label: "Collected"
    note: "Memory freed."
    icon: check
```

```js
// Memory leak: the listener keeps 'bigData' alive forever
function setup() {
  const bigData = new Array(1_000_000).fill('x');
  window.addEventListener('resize', () => console.log(bigData.length));
}

// Fix: remove the listener when you do not need it
function setupSafe() {
  const handler = () => console.log('resized');
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}
```

## Doing less work

Performance often means avoiding repeated work. A **debounce** waits until the user stops typing before running costly code.

```js
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const onSearch = debounce((text) => console.log('Search', text), 300);
// typing fast calls onSearch many times, but it runs once, 300ms after the last key
```

```figure
type: layers
caption: "Common leak sources."
items:
  - label: "Event listeners"
    note: "Never removed."
    icon: gear
  - label: "Timers"
    note: "setInterval never cleared."
    icon: gear
  - label: "Global variables"
    note: "Hold data forever."
    icon: globe
  - label: "Big caches"
    note: "Grow without a limit."
    icon: database
```

## Common mistakes

- Guessing what is slow. Measure first with the Performance tab in DevTools.
- Forgetting `clearInterval` and `removeEventListener`.
- Doing heavy work inside a loop that could run once outside it.

## Try it yourself

Open the DevTools Performance tab, record a page interaction, and find the longest task. Write what caused it.
