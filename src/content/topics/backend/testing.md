---
title: 'Testing'
summary: 'Backend tests call your code and API like a client and check the answers. They protect you when you change things.'
resources:
  - type: article
    title: 'The practical test pyramid'
    url: https://martinfowler.com/articles/practical-test-pyramid.html
  - type: docs
    title: 'Vitest guide'
    url: https://vitest.dev/guide/
---

## Test the API like a client

Unit tests check single functions. **Integration tests** call the real endpoint, with a test database, and check status and body.

```js
import request from 'supertest';
import { app } from './app.js';

describe('POST /users', () => {
  it('creates a user and returns 201', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'ana@example.com' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Ana' });
  });

  it('rejects an invalid email with 400', async () => {
    const res = await request(app).post('/users').send({ name: 'Ana', email: 'nope' });
    expect(res.status).toBe(400);
  });

  it('requires login for /me', async () => {
    const res = await request(app).get('/me');
    expect(res.status).toBe(401);
  });
});
```

```figure
type: layers
caption: "A healthy test mix."
items:
  - label: "Few end-to-end"
    note: "Whole system."
    icon: browser
  - label: "Some integration"
    note: "API with test database."
    icon: server
  - label: "Many unit"
    note: "Pure logic."
    icon: code
```

```figure
type: flow
caption: "Each test is independent."
items:
  - label: "Set up data"
    note: "Fresh test database."
    icon: database
  - label: "Call the API"
    note: "Like a client."
    icon: browser
  - label: "Assert"
    note: "Status and body."
    icon: check
  - label: "Clean up"
    note: "Leave nothing behind."
    icon: gear
```

## Common mistakes

- Tests that depend on each other's data.
- Calling real external services such as payments. Use fakes.
- Testing only success. Test 400, 401, 403 and 404 too.

## Try it yourself

Write tests for a `GET /posts/:id` endpoint: found (200), missing (404) and a bad id (400).
