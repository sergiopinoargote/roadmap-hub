---
title: 'Async and await'
summary: 'async and await let you write code that waits for results in a simple top-to-bottom style, on top of promises.'
resources:
  - type: course
    title: 'Async/await'
    url: https://javascript.info/async-await
  - type: docs
    title: 'async function (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
---

## Promises that read like normal code

Mark a function `async`, and use `await` before a promise. The function pauses at that line until the result is ready, but the rest of the page keeps working.

```js
async function loadUser(id) {
  const response = await fetch('/api/users/' + id);
  const user = await response.json();
  return user;
}

loadUser(7).then((user) => console.log(user.name));
```

```figure
type: flow
caption: "What happens at each await."
items:
  - label: "await fetch()"
    note: "The function pauses."
    icon: gear
  - label: "Page keeps running"
    note: "Nothing is blocked."
    icon: browser
  - label: "Result arrives"
    note: "The function continues."
    icon: check
```

## Errors and parallel work

Use `try...catch` for errors. Use `Promise.all` when two requests do not depend on each other.

```js
async function loadAll() {
  try {
    const [user, orders] = await Promise.all([
      fetch('/api/user').then((r) => r.json()),
      fetch('/api/orders').then((r) => r.json()),
    ]);
    return { user, orders };
  } catch (error) {
    console.error('Could not load', error);
    return null;
  }
}
```

```figure
type: compare
caption: "Sequential or parallel?"
columns:
  - title: "await one by one"
    items:
      - "Second waits for the first"
      - "Slower"
      - "Needed when one depends on the other"
  - title: "Promise.all"
    items:
      - "Both start together"
      - "Faster"
      - "For independent jobs"
```

## Common mistakes

- Using `await` outside an `async` function.
- Awaiting inside a loop when the jobs could run in parallel.
- Forgetting `try...catch`, so a failed request crashes the flow.

## Try it yourself

Write an `async` function that loads two URLs in parallel and prints how many items each returned. Add a `try...catch`.
