---
title: 'REST APIs'
summary: 'A REST API exposes things (resources) at URLs and uses HTTP methods to act on them. It is predictable and easy to use.'
resources:
  - type: article
    title: 'REST API tutorial'
    url: https://restfulapi.net/
  - type: docs
    title: 'Web API design best practices'
    url: https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
---

## Nouns in URLs, verbs in methods

Name URLs after **things** (`/users`, `/orders`). The HTTP method says the action. This makes the API easy to guess.

```http
GET    /users          list users
POST   /users          create a user
GET    /users/7        read user 7
PUT    /users/7        replace user 7
PATCH  /users/7        change part of user 7
DELETE /users/7        delete user 7
GET    /users/7/orders list orders of user 7
```

```js
import express from 'express';
const app = express();
app.use(express.json());

const users = [{ id: 7, name: 'Ana' }];

app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.post('/users', (req, res) => {
  const user = { id: Date.now(), name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});
```

```figure
type: flow
caption: "Anatomy of a call."
items:
  - label: "Client"
    note: "POST /users with JSON."
    icon: browser
  - label: "API"
    note: "Validates and saves."
    icon: server
  - label: "Response"
    note: "201 and the new user."
    icon: check
```

```figure
type: compare
caption: "Good or bad URL names?"
columns:
  - title: "Good"
    items:
      - "/users/7"
      - "/users/7/orders"
      - "Plural nouns, no verbs"
  - title: "Bad"
    items:
      - "/getUser?id=7"
      - "/createNewUser"
      - "Verbs in the path"
```

## Common mistakes

- Verbs in URLs such as `/deleteUser`.
- Returning 200 for every case, even errors.
- Changing the shape of responses without warning clients.

## Try it yourself

Design the URLs and methods for a blog: posts, comments on a post, and likes. Write them like the table above.
