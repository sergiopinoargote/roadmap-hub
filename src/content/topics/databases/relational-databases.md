---
title: 'Relational databases'
summary: 'A relational database stores data in tables that link to each other with keys. Each fact lives in one place.'
resources:
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
  - type: docs
    title: 'SQLite documentation'
    url: https://www.sqlite.org/docs.html
---

## Tables that point to each other

Do not repeat a customer name in every order. Store it once in `customers` and point to it from `orders`. PostgreSQL, MySQL, SQLite and SQL Server work this way.

```sql
-- Two related tables instead of one giant table
CREATE TABLE customers (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       NUMERIC(10,2) NOT NULL
);

-- One customer, many orders. The link is customer_id.
SELECT c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id;
```

```figure
type: flow
caption: "How tables relate."
items:
  - label: "customers"
    note: "One row per customer."
    icon: user
  - label: "orders.customer_id"
    note: "Points to a customer."
    icon: database
  - label: "JOIN"
    note: "Brings them together."
    icon: gear
```

```figure
type: compare
caption: "One big table or related tables?"
columns:
  - title: "One big table"
    items:
      - "Repeated data"
      - "Change a name in many places"
      - "Easy to get inconsistent"
  - title: "Related tables"
    items:
      - "Each fact stored once"
      - "Change in one place"
      - "Data stays consistent"
```

Relationships are **one-to-many** (customer to orders), **many-to-many** (students and courses, through a middle table) and **one-to-one** (rare).

## Common mistakes

- Storing lists in a single column, such as `"1,2,3"`.
- Skipping foreign keys, so orphan rows appear.
- Choosing NoSQL by habit when your data is clearly relational.

## Try it yourself

Design tables for a school: students, courses and enrollments. Which relationship needs a middle table?
