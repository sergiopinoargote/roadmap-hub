---
title: 'API design'
summary: 'A good API is predictable: nouns for resources, HTTP methods for actions, the right status codes, clear errors, pagination and versions.'
resources:
  - type: docs
    title: 'Web API design best practices'
    url: https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
  - type: docs
    title: 'Azure Architecture Center'
    url: https://learn.microsoft.com/en-us/azure/architecture/
---

## Make it easy to guess

```javascript
REST API design: resources are nouns, HTTP methods are verbs

GET    /api/v1/books            list (with ?page=2&limit=20&sort=title)
GET    /api/v1/books/42         read one
POST   /api/v1/books            create       -> 201 Created + Location header
PUT    /api/v1/books/42         replace      PATCH changes only some fields
DELETE /api/v1/books/42         remove       -> 204 No Content

Status codes: 200 OK, 201 Created, 204 No Content, 400 Bad input, 401 Not signed in,
              403 Not allowed, 404 Not found, 409 Conflict, 429 Too many requests, 500 Server error

// A consistent error body
{ "error": { "code": "VALIDATION_ERROR", "message": "title is required", "field": "title" } }

// Express
app.post('/api/v1/books', requireAuth, async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'title is required' } });
  const book = await db.books.create({ title });
  res.status(201).location(`/api/v1/books/${book.id}`).json(book);
});

Good habits: version the API (/v1), paginate lists, validate every input, use HTTPS,
rate limit, keep names consistent, document with OpenAPI.
```

```figure
type: flow
caption: "A request to create."
items:
  - label: "POST /books"
    note: "Client sends data."
    icon: globe
  - label: "Validate and authorize"
    note: "Reject bad input."
    icon: lock
  - label: "Save"
    note: "Database write."
    icon: database
  - label: "201 Created"
    note: "Return the new item."
    icon: check
```

```figure
type: layers
caption: "Design checklist."
items:
  - label: "Resources"
    note: "Plural nouns."
    icon: file
  - label: "Status codes"
    note: "Honest and exact."
    icon: check
  - label: "Pagination and filters"
    note: "For lists."
    icon: gear
  - label: "Versioning"
    note: "Do not break clients."
    icon: box
```

## Common mistakes

- Verbs in URLs such as `/getUsers`.
- Always returning 200, even on errors.
- Changing responses in place and breaking existing clients.

## Try it yourself

Design the endpoints for a to-do app and list the status codes each one can return.
