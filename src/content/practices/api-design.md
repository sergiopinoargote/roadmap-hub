---
title: API design
summary: Design HTTP APIs that are predictable, safe to change and easy to use.
order: 5
---

An API is a promise to the people who build on it. Predictable naming and clear errors save them, and you, a lot of time.

## Name resources, not actions

Use nouns for URLs and let the HTTP method say what happens.

```text
GET    /orders          list orders
POST   /orders          create an order
GET    /orders/42       read one order
PATCH  /orders/42       update part of it
DELETE /orders/42       remove it
```

## Use status codes correctly

Return 200 or 201 for success, 400 when the request is wrong, 401 when the caller isn't signed in, 403 when they aren't allowed, 404 when it doesn't exist, and 500 only for your own failures. Don't return 200 with an error hidden in the body.

## Make errors helpful

Return a consistent shape with a stable code and a message a developer can act on.

```json
{ "error": { "code": "invalid_email", "message": "Email must contain an @" } }
```

## Plan for lists

Add pagination from the start, with a limit and a cursor or page. Let clients filter and sort with query parameters instead of inventing a new endpoint for each need.

## Version and don't break

Adding a field is safe. Renaming or removing one breaks clients. When you must make a breaking change, put the version in the URL or a header and keep the old one running for a while.

## Secure it

Authenticate every request, check permissions on the server, rate-limit callers and validate all input.

## Document it

Publish an OpenAPI description with example requests and responses. If it isn't documented, people will guess.
