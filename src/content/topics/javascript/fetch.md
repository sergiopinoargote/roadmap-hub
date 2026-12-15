---
title: 'Fetch'
summary: 'fetch asks a server for data, or sends data to it. It returns a promise, so you use it with await.'
resources:
  - type: course
    title: 'Fetch'
    url: https://javascript.info/fetch
  - type: docs
    title: 'Fetch API (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
---

## Ask a server for data

```figure
type: flow
caption: "A request and its answer."
items:
  - label: "Your code"
    note: "Calls fetch."
    icon: code
  - label: "Server"
    note: "Receives the request."
    icon: server
  - label: "Response"
    note: "Status and body."
    icon: file
  - label: "response.json()"
    note: "Reads the data."
    icon: check
```

```js
async function getUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  if (!response.ok) {
    throw new Error('Server answered ' + response.status);
  }

  return response.json();
}

getUsers().then((users) => console.log(users.length));
```

`fetch` only fails on network problems. A 404 or 500 still gives a response, so always check `response.ok`.

## Send data

```js
async function createPost(title) {
  const response = await fetch('/api/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error('Failed: ' + response.status);
  return response.json();
}
```

```figure
type: compare
caption: "GET or POST?"
columns:
  - title: "GET"
    items:
      - "Reads data"
      - "No body"
      - "Default method"
  - title: "POST"
    items:
      - "Sends new data"
      - "Has a JSON body"
      - "Needs the Content-Type header"
```

## Common mistakes

- Not checking `response.ok`.
- Forgetting `await` before `response.json()`.
- Sending an object without `JSON.stringify`.

## Try it yourself

Fetch a public API of your choice, print one field of the first item, and show a clear message if the request fails.
