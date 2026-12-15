---
title: 'Relational databases'
summary: 'A relational database stores data in tables linked by keys. It enforces rules, so your data stays correct.'
resources:
  - type: docs
    title: 'PostgreSQL tutorial'
    url: https://www.postgresql.org/docs/current/tutorial.html
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
---

## Tables that relate

Each **table** holds one kind of thing. Each row has a **primary key**. A **foreign key** points from one table to another, so you avoid copying data.

```sql
-- Two related tables
CREATE TABLE users (
  id    SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name  TEXT NOT NULL
);

CREATE TABLE orders (
  id      SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  total   INTEGER NOT NULL CHECK (total >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX orders_user_id_idx ON orders (user_id);
```

```figure
type: layers
caption: "Rules the database enforces."
items:
  - label: "Primary key"
    note: "Each row is unique."
    icon: lock
  - label: "Foreign key"
    note: "Links must be real."
    icon: gear
  - label: "NOT NULL, CHECK"
    note: "Bad values are refused."
    icon: warning
  - label: "Transactions"
    note: "All or nothing."
    icon: check
```

```figure
type: compare
caption: "When to choose it."
columns:
  - title: "Relational (PostgreSQL, MySQL)"
    items:
      - "Structured data with relations"
      - "Strong consistency"
      - "Powerful queries with SQL"
  - title: "Other kinds"
    items:
      - "Flexible or huge, simple data"
      - "Special shapes like graphs"
      - "See the NoSQL lesson"
```

## Common mistakes

- No index on foreign keys that you filter or join by.
- Storing lists in one text column instead of a related table.
- Skipping constraints and relying only on app code.

## Try it yourself

Draw the tables for a library: books, authors, members and loans. Mark primary and foreign keys.
