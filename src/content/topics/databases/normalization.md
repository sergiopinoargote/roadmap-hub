---
title: 'Normalization'
summary: 'Normalization organizes tables so every fact is stored once. It prevents repeated data and update bugs.'
resources:
  - type: article
    title: 'Database normalization basics'
    url: https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## One fact, one place

```sql
-- BEFORE: one table repeats data and mixes topics
-- orders(id, customer_name, customer_city, product1, product2, product3)

-- 1NF: one value per cell, no repeating columns
-- 2NF: every column depends on the whole key
-- 3NF: columns depend only on the key, not on other columns

-- AFTER: each fact in one place
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT, price NUMERIC(10,2));
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
CREATE TABLE order_items (
  order_id   INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity   INTEGER NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

```figure
type: layers
caption: "The first three forms."
items:
  - label: "1NF"
    note: "One value per cell, no lists."
    icon: file
  - label: "2NF"
    note: "Columns depend on the whole key."
    icon: lock
  - label: "3NF"
    note: "Columns depend only on the key."
    icon: check
```

```figure
type: compare
caption: "Normalized or denormalized?"
columns:
  - title: "Normalized"
    items:
      - "No repeated data"
      - "Safe updates"
      - "More joins"
  - title: "Denormalized"
    items:
      - "Fewer joins, faster reads"
      - "Duplicates to keep in sync"
      - "Use on purpose, e.g. reports"
```

Start normalized. Denormalize only when you measure a real read-speed problem.

## Common mistakes

- Columns like `phone1`, `phone2`, `phone3`. Use another table.
- Storing a calculated total that goes out of date.
- Over-normalizing into dozens of tiny tables nobody understands.

## Try it yourself

Take a spreadsheet of orders with customer data on every row and split it into normalized tables.
