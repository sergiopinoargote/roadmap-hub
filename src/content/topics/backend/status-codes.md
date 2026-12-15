---
title: 'Status codes'
summary: 'A status code is a 3-digit number that tells the client how a request went. The first digit gives the family.'
resources:
  - type: docs
    title: 'HTTP response status codes'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
  - type: docs
    title: 'HTTP status 429'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
---

## A number that says what happened

Always return the right code. Clients and tools rely on it, not only on the message.

```figure
type: layers
caption: "The five families."
items:
  - label: "2xx"
    note: "Success."
    icon: check
  - label: "3xx"
    note: "Redirect."
    icon: globe
  - label: "4xx"
    note: "Client made a mistake."
    icon: warning
  - label: "5xx"
    note: "Server made a mistake."
    icon: server
```

```text
200 OK            it worked
201 Created       a new thing exists
204 No Content    worked, nothing to send back
301 Moved         the URL changed for good
304 Not Modified  use your cached copy
400 Bad Request   your input is wrong
401 Unauthorized  you are not logged in
403 Forbidden     logged in, but not allowed
404 Not Found     it does not exist
409 Conflict      clashes with current state
429 Too Many      slow down
500 Server Error  our bug
503 Unavailable   try again later
```

```figure
type: compare
caption: "401 or 403?"
columns:
  - title: "401"
    items:
      - "Not authenticated"
      - "Missing or bad login"
      - "Ask the user to log in"
  - title: "403"
    items:
      - "Authenticated but not allowed"
      - "Wrong permission"
      - "Logging in again will not help"
```

## Common mistakes

- Returning 200 with an error message inside.
- Using 500 for bad user input. That is a 4xx.
- Mixing up 401 and 403.

## Try it yourself

For a "delete a post" endpoint, list the status code for each case: success, post missing, not the author, not logged in.
