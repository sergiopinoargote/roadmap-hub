---
title: 'JSON'
summary: 'JSON is the usual format for API data. Keep the shape of your responses clear and the same across the whole API.'
resources:
  - type: docs
    title: 'Introducing JSON'
    url: https://www.json.org/json-en.html
  - type: course
    title: 'JSON methods'
    url: https://javascript.info/json
---

## The shape of your data

An API is a promise about shapes. Clients rely on field names and types, so choose them with care.

```json
{
  "id": 7,
  "name": "Ana",
  "email": "ana@example.com",
  "roles": ["admin", "editor"],
  "address": { "city": "Milan", "zip": "20100" },
  "createdAt": "2026-12-15T10:30:00Z"
}
```

- Use one style for names, such as `camelCase`.
- Send dates as ISO 8601 text in UTC.
- Use real arrays and objects, not text that has to be parsed again.

```json
// Error responses should have one shape everywhere
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email is not valid",
    "field": "email"
  }
}
```

```figure
type: compare
caption: "Consistent or messy?"
columns:
  - title: "Consistent"
    items:
      - "Same error shape everywhere"
      - "Same naming style"
      - "Clients write one handler"
  - title: "Messy"
    items:
      - "Different error shapes"
      - "Mixed name styles"
      - "Clients need special cases"
```

## Common mistakes

- Returning `null` in one place and a missing field in another.
- Sending money as a float. Use cents as integers.
- Sending huge responses with no pagination.

## Try it yourself

Design the JSON for a product list response with pagination: items, total and next page.
