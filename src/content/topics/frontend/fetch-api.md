---
title: 'Fetch and APIs'
summary: 'The Fetch API lets JavaScript request data from a server and send data back, using the browser built-in fetch function.'
resources:
  - type: docs
    title: 'Fetch API (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
  - type: course
    title: 'Fetch'
    url: https://javascript.info/fetch
---

## Talking to servers from JavaScript

`fetch` is a built-in function. You give it a URL, and it asks a server for data. The server usually answers with **JSON**, a simple text format for data.

```figure
type: flow
caption: "A request and its response."
items:
  - label: Your code calls fetch
    note: With a URL.
    icon: code
  - label: Request goes out
    note: Over the internet.
    icon: globe
  - label: Server answers
    note: Status code and JSON.
    icon: server
  - label: You use the data
    note: Show it on the page.
    icon: browser
```

## Get data (GET)

```js
async function loadUser() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

  if (!response.ok) {
    throw new Error('Request failed: ' + response.status);
  }

  const user = await response.json();
  console.log(user.name);
}

loadUser();
```

Two awaits: one for the response and one to read the body as JSON. `response.ok` is `true` for status codes 200 to 299.

## Send data (POST)

```js
async function createPost() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Hello', body: 'My first post', userId: 1 }),
  });

  const created = await response.json();
  console.log(created);
}
```

`JSON.stringify` turns an object into text. `JSON.parse` does the opposite.

## Show it on the page

```js
async function showUsers() {
  const list = document.querySelector('#users');
  list.textContent = 'Loading...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();

    list.textContent = '';
    for (const user of users) {
      const li = document.createElement('li');
      li.textContent = user.name;
      list.append(li);
    }
  } catch (error) {
    list.textContent = 'Could not load users.';
  }
}
```

```figure
type: layers
caption: "Three states every request screen needs."
items:
  - label: Loading
    note: Tell the user to wait.
    icon: gear
  - label: Success
    note: Show the data.
    icon: check
  - label: Error
    note: Explain what went wrong.
    icon: warning
```

## Common mistakes

- Thinking `fetch` fails on a 404. It only fails on network problems, so check `response.ok`.
- Forgetting `await response.json()`.
- Not showing a loading or error message.

## Try it yourself

Fetch the list of users from `https://jsonplaceholder.typicode.com/users` and show their names in a list. Add a loading message and an error message.
