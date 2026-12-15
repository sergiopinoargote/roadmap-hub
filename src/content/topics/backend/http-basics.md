---
title: 'HTTP basics'
summary: 'HTTP is the language browsers and servers use to talk. A request asks for something, a response answers it.'
resources:
  - type: docs
    title: 'HTTP overview (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview
  - type: docs
    title: 'HTTP methods (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods
---

## Request and response

Every web interaction is a pair: the client sends a **request**, the server sends back a **response**. Both have a first line, headers and sometimes a body.

```figure
type: flow
caption: "One HTTP round trip."
items:
  - label: "Client"
    note: "Sends a request."
    icon: browser
  - label: "Server"
    note: "Does the work."
    icon: server
  - label: "Response"
    note: "Status, headers, body."
    icon: file
```

```http
GET /users/7 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <token>

---

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60

{ "id": 7, "name": "Ana" }
```

```figure
type: layers
caption: "Parts of a request."
items:
  - label: "Method"
    note: "GET, POST, PUT, DELETE."
    icon: gear
  - label: "URL path"
    note: "What you want."
    icon: globe
  - label: "Headers"
    note: "Extra information."
    icon: file
  - label: "Body"
    note: "Data you send."
    icon: box
```

```figure
type: compare
caption: "Safe or changes data?"
columns:
  - title: "GET"
    items:
      - "Only reads"
      - "Can be cached"
      - "Never changes data"
  - title: "POST, PUT, DELETE"
    items:
      - "Create, replace, remove"
      - "Usually not cached"
      - "Change data on the server"
```

## Common mistakes

- Using GET to change data.
- Putting secrets in the URL. URLs end up in logs.
- Ignoring the `Content-Type` header when sending a body.

## Try it yourself

Open your browser DevTools, go to the Network tab, load any page and read one request and its response headers.
