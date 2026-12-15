---
title: 'Async JavaScript'
summary: 'Some tasks take time, like loading data. Async JavaScript lets the page keep working while it waits, using promises and async/await.'
resources:
  - type: course
    title: 'Promises and async/await'
    url: https://javascript.info/async
  - type: course
    title: 'Event loop'
    url: https://javascript.info/event-loop
---

## Waiting without freezing

Loading data from a server takes time. If JavaScript stopped and waited, the whole page would freeze. **Asynchronous** code starts a task, keeps going, and comes back when the task is done.

```figure
type: flow
caption: "The page keeps working while the task runs."
items:
  - label: Start the task
    note: For example, ask a server for data.
    icon: code
  - label: Keep going
    note: The page stays responsive.
    icon: browser
  - label: Task finishes
    note: The result is ready.
    icon: server
  - label: Your code continues
    note: Show the data.
    icon: check
```

## Promises

A **promise** is a note saying "I will give you a value later". It can end in success or in failure.

```js
const promise = fetch('https://api.example.com/users');

promise
  .then((response) => response.json())
  .then((users) => console.log(users))
  .catch((error) => console.log('Something failed', error));
```

- `.then` runs when it works.
- `.catch` runs if it fails.

## async and await: the easy way

`await` pauses **inside** an async function until the promise is ready. The page is not frozen.

```js
async function loadUsers() {
  try {
    const response = await fetch('https://api.example.com/users');
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log('Something failed', error);
  }
}

loadUsers();
```

It reads from top to bottom like normal code, which makes it easier to understand than a chain of `.then`.

```figure
type: compare
caption: "Same work, two styles."
columns:
  - title: then / catch
    items:
      - Chains of functions
      - Harder to read when long
  - title: async / await
    items:
      - Reads top to bottom
      - try / catch for errors
```

## Running things at the same time

```js
const [users, posts] = await Promise.all([
  fetch('/api/users').then((r) => r.json()),
  fetch('/api/posts').then((r) => r.json()),
]);
```

`Promise.all` starts both requests together and waits for both. It is faster than doing them one after the other.

## Common mistakes

- Forgetting `await`. You then get a promise instead of the value.
- Using `await` outside an `async` function.
- Not handling errors. Networks fail, so always use `try / catch`.

## Try it yourself

Write an async function that waits one second using `new Promise((resolve) => setTimeout(resolve, 1000))` and then prints "Done". Call it and print "Waiting..." right after the call. Which one appears first?
