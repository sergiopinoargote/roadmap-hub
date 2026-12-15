---
title: 'Indexes'
summary: 'An index lets the database find rows fast without reading the whole table, like the index of a book. It speeds reads and slows writes a little.'
resources:
  - type: docs
    title: 'Indexes'
    url: https://www.postgresql.org/docs/current/indexes.html
  - type: course
    title: 'Use the Index, Luke'
    url: https://use-the-index-luke.com/
---

## Find, do not scan

```sql
-- Without an index: the database reads every row (full scan)
SELECT * FROM users WHERE email = 'ana@mail.com';

-- Create an index on the column you search by
CREATE INDEX idx_users_email ON users (email);

-- Now it jumps straight to the row (like a book index)

-- Composite index: order matters (left to right)
CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at);
-- Helps: WHERE customer_id = 5
-- Helps: WHERE customer_id = 5 AND created_at > '2025-01-01'
-- Does NOT help: WHERE created_at > '2025-01-01'  (alone)

-- Unique index = a UNIQUE constraint
CREATE UNIQUE INDEX idx_users_email_u ON users (email);
```

```figure
type: compare
caption: "Without and with an index."
columns:
  - title: "No index"
    items:
      - "Reads every row"
      - "Slower as the table grows"
      - "Fine for tiny tables"
  - title: "Index"
    items:
      - "Jumps to the matching rows"
      - "Stays fast on millions of rows"
      - "Costs space and write time"
```

```figure
type: layers
caption: "What to index."
items:
  - label: "Columns in WHERE"
    note: "What you search by."
    icon: code
  - label: "Foreign keys"
    note: "Used in joins."
    icon: database
  - label: "ORDER BY columns"
    note: "Avoid big sorts."
    icon: gear
```

## Common mistakes

- Indexing every column. Each index slows `INSERT` and `UPDATE`.
- Wrong column order in a composite index.
- Wrapping the column in a function, such as `WHERE LOWER(email) = ...`, so the index is not used.

## Try it yourself

Fill a table with 100,000 rows, time a query without an index, add one, and time it again.
