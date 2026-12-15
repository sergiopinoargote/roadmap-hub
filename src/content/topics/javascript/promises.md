---
title: 'Promises'
summary: 'A promise is a value that will arrive later. It is either waiting, finished with a result, or failed with an error.'
resources:
  - type: course
    title: 'Promise basics'
    url: https://javascript.info/promise-basics
  - type: docs
    title: 'Promise (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise
---

## A ticket for a result

Some jobs take time: loading data, waiting a timer. A **promise** is like a ticket you get while you wait. Later it turns into a result or an error.

```figure
type: flow
caption: "The life of a promise."
items:
  - label: "Pending"
    note: "Waiting for the result."
    icon: gear
  - label: "Fulfilled"
    note: "It worked. You get a value."
    icon: check
  - label: "Rejected"
    note: "It failed. You get an error."
    icon: warning
```

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

wait(500)
  .then(() => console.log('Half a second passed'))
  .catch((err) => console.error('Failed', err))
  .finally(() => console.log('Done'));
```

- `.then()` runs when it works.
- `.catch()` runs when it fails.
- `.finally()` runs in both cases.

## Several promises together

```js
const a = fetch('/api/user').then((r) => r.json());
const b = fetch('/api/orders').then((r) => r.json());

Promise.all([a, b]).then(([user, orders]) => {
  console.log(user, orders);   // runs when BOTH finish
});

Promise.race([a, wait(3000)]); // first one to finish wins
```

```figure
type: compare
caption: "Which helper?"
columns:
  - title: "Promise.all"
    items:
      - "Waits for every promise"
      - "Fails if one fails"
      - "Best for parallel requests"
  - title: "Promise.race"
    items:
      - "First to finish wins"
      - "Result or error"
      - "Good for timeouts"
```

## Common mistakes

- Forgetting `.catch()`. Errors then go unnoticed.
- Not returning the promise inside `.then()`, which breaks the chain.
- Running requests one after another when they could run together with `Promise.all`.

## Try it yourself

Write a function `delay(ms)` that returns a promise. Use `Promise.all` to wait for three delays at once and log the total time.
