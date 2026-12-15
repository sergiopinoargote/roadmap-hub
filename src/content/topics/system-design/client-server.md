---
title: 'Client-server architecture'
summary: 'A client asks, a server answers. This request and response pattern is the base of almost every web and mobile app.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: docs
    title: 'HTTP overview (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview
---

## Ask and answer

```javascript
Client                         Server
(browser, phone app)           (program on a computer that waits for requests)

1. Client:  GET /users/7 HTTP/1.1  Host: api.example.com
2. Server:  looks up user 7 in the database
3. Server:  200 OK  {"id": 7, "name": "Ana"}
4. Client:  draws the profile on screen

// A tiny server (Node.js)
import http from 'node:http';
http.createServer((req, res) => {
  if (req.url === '/users/7') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ id: 7, name: 'Ana' }));
  } else { res.statusCode = 404; res.end('Not found'); }
}).listen(3000);

// The client
const user = await (await fetch('http://localhost:3000/users/7')).json();
```

```figure
type: flow
caption: "One request."
items:
  - label: "Client"
    note: "Browser or app."
    icon: browser
  - label: "Request"
    note: "URL, method, data."
    icon: globe
  - label: "Server"
    note: "Runs your code."
    icon: server
  - label: "Response"
    note: "Status and data."
    icon: file
```

```figure
type: layers
caption: "Where things live."
items:
  - label: "Client"
    note: "Screens and input."
    icon: phone
  - label: "Server"
    note: "Rules and security."
    icon: server
  - label: "Database"
    note: "Saved data."
    icon: database
```

## Common mistakes

- Trusting the client for rules such as price or permissions.
- Putting secrets in client code.
- Forgetting that every request can fail or be slow.

## Try it yourself

Run the small server and open `http://localhost:3000/users/7` in your browser.
