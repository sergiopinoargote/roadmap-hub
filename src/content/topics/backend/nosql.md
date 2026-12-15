---
title: 'NoSQL databases'
summary: 'NoSQL databases drop the fixed tables for other shapes: documents, key-value pairs, wide columns or graphs. Each shape fits some jobs better.'
resources:
  - type: docs
    title: 'MongoDB documentation'
    url: https://www.mongodb.com/docs/
  - type: docs
    title: 'Redis documentation'
    url: https://redis.io/docs/latest/
---

## Different shapes for different jobs

NoSQL means "not only SQL". These databases store data in a form closer to how your code uses it, and many scale across servers more easily.

```js
// Document store (MongoDB): the order contains its items
{
  "_id": "o-1001",
  "customer": { "id": 7, "name": "Ana" },
  "items": [
    { "sku": "A1", "qty": 2, "price": 1500 },
    { "sku": "B2", "qty": 1, "price": 900 }
  ],
  "status": "paid"
}

// Key-value store (Redis)
SET session:abc123 "{\"userId\":7}" EX 3600
GET session:abc123
```

```figure
type: layers
caption: "Main kinds."
items:
  - label: "Document"
    note: "JSON-like records (MongoDB)."
    icon: file
  - label: "Key-value"
    note: "Fast lookup by key (Redis)."
    icon: box
  - label: "Wide column"
    note: "Huge writes (Cassandra)."
    icon: database
  - label: "Graph"
    note: "Links between things (Neo4j)."
    icon: globe
```

```figure
type: compare
caption: "Relational or NoSQL?"
columns:
  - title: "Relational"
    items:
      - "Data with many relations"
      - "Strong rules and joins"
      - "A safe default"
  - title: "NoSQL"
    items:
      - "Flexible or very large data"
      - "Simple access by key"
      - "Scale across many servers"
```

## Common mistakes

- Choosing NoSQL because it is trendy, then needing joins.
- Copying the same data into many documents with no plan to update it.
- Treating a cache like a database. It can lose data.

## Try it yourself

Take a blog with posts, authors and comments. Decide which parts you would embed in one document and which you would keep separate.
