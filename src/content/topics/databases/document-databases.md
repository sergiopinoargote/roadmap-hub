---
title: 'Document databases'
summary: 'A document database stores flexible JSON-like documents. Data you read together lives together, with no joins needed.'
resources:
  - type: docs
    title: 'MongoDB manual'
    url: https://www.mongodb.com/docs/manual/
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Store data as it is used

```javascript
// MongoDB: one document holds the whole order, nested
db.orders.insertOne({
  customer: { id: 7, name: 'Ana' },
  items: [
    { sku: 'A1', qty: 2, price: 9.5 },
    { sku: 'B4', qty: 1, price: 20 }
  ],
  status: 'paid',
  createdAt: new Date()
});

// Find
db.orders.find({ status: 'paid', 'items.sku': 'A1' });

// Update one field
db.orders.updateOne({ _id: id }, { $set: { status: 'shipped' } });

// Index to keep it fast
db.orders.createIndex({ 'customer.id': 1 });
```

```figure
type: compare
caption: "Rows or documents?"
columns:
  - title: "Relational rows"
    items:
      - "Fixed columns"
      - "Data split in many tables"
      - "Joins and strict schema"
  - title: "Documents"
    items:
      - "Flexible fields"
      - "Nested data in one place"
      - "Easy to change shape"
```

```figure
type: layers
caption: "Good fits."
items:
  - label: "Content and catalogs"
    note: "Items with different fields."
    icon: file
  - label: "Fast-moving products"
    note: "Schema changes often."
    icon: gear
  - label: "Read-together data"
    note: "Order with its items."
    icon: box
```

MongoDB and Firestore are examples. Documents can still be validated with a schema, and you still need indexes.

## Common mistakes

- Embedding data that grows without limit, such as every comment in a post.
- Duplicating data and never keeping copies in sync.
- Choosing documents when you need many cross-table transactions and reports.

## Try it yourself

Model a product catalog in documents: a book, a phone and a shirt, each with different fields.
