---
title: 'The event loop'
summary: 'JavaScript does one thing at a time. The event loop decides what runs next, so waiting jobs never freeze your page.'
resources:
  - type: course
    title: 'Event loop'
    url: https://javascript.info/event-loop
  - type: docs
    title: 'Event loop (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop
---

## One worker, one queue

JavaScript has a single main thread. Slow jobs, such as timers and network requests, are handed to the browser. When they finish, their callbacks wait in a queue until the main thread is free.

```figure
type: flow
caption: "How a timer callback runs."
items:
  - label: "Call stack"
    note: "Runs your code now."
    icon: gear
  - label: "Browser"
    note: "Waits for the timer."
    icon: browser
  - label: "Queue"
    note: "Holds the finished callback."
    icon: box
  - label: "Event loop"
    note: "Moves it to the stack when free."
    icon: check
```

```js
console.log('1: start');

setTimeout(() => console.log('4: timeout'), 0);

Promise.resolve().then(() => console.log('3: promise'));

console.log('2: end');

// Output order: 1, 2, 3, 4
```

Promise callbacks (microtasks) go before timer callbacks (macrotasks). That is why "promise" prints before "timeout" even with a delay of 0.

```figure
type: compare
caption: "Which goes first?"
columns:
  - title: "Microtasks"
    items:
      - "Promise .then"
      - "await continuation"
      - "Run right after current code"
  - title: "Macrotasks"
    items:
      - "setTimeout, setInterval"
      - "Events like click"
      - "Run after microtasks"
```

## Never block the loop

A long `for` loop with millions of steps keeps the stack busy, so clicks and animations freeze. Split heavy work into smaller pieces or move it to a Web Worker.

## Common mistakes

- Thinking `setTimeout(fn, 0)` runs immediately. It runs after the current code.
- Running heavy calculations on the main thread.
- Expecting code after an async call to wait for it without `await`.

## Try it yourself

Without running it, predict the print order of a script with two `console.log` calls, a `setTimeout` and a promise. Then run it and compare.
