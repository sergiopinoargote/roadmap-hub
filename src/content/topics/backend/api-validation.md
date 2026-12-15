---
title: 'Input validation'
summary: 'Never trust data from outside. Check every input at the door of your API and reject anything that does not match.'
resources:
  - type: docs
    title: 'OWASP input validation'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
  - type: docs
    title: 'HTTP 400 (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/400
---

## Check at the door

Clients can send anything: missing fields, wrong types, huge texts, or hostile data. Validate at the edge, with a schema, before the data reaches your logic or database.

```js
import { z } from 'zod';

const CreateUser = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  age: z.number().int().min(13).max(120).optional(),
});

app.post('/users', (req, res) => {
  const result = CreateUser.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: { code: 'VALIDATION_ERROR', issues: result.error.issues },
    });
  }
  const user = createUser(result.data);   // only clean data goes on
  res.status(201).json(user);
});
```

```figure
type: flow
caption: "Validation in the request path."
items:
  - label: "Request"
    note: "Raw data arrives."
    icon: browser
  - label: "Schema check"
    note: "Types, ranges, formats."
    icon: gear
  - label: "Business logic"
    note: "Only clean data."
    icon: code
  - label: "400 if invalid"
    note: "With clear details."
    icon: warning
```

```figure
type: compare
caption: "Client or server validation?"
columns:
  - title: "In the browser"
    items:
      - "Fast feedback for the user"
      - "Can be bypassed"
      - "Nice to have"
  - title: "On the server"
    items:
      - "Cannot be bypassed"
      - "The real protection"
      - "Required"
```

## Common mistakes

- Validating only in the front end.
- Accepting unknown extra fields silently.
- Returning vague errors. Say which field failed and why.

## Try it yourself

Write a schema for a "create product" request with name, price (positive number) and tags (at most five). Test it with bad inputs.
