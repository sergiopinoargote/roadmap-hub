---
title: 'Joins'
summary: 'A JOIN combines rows from two tables using a matching column. INNER keeps matches only; LEFT keeps every row from the left table.'
resources:
  - type: docs
    title: 'Joins in PostgreSQL'
    url: https://www.postgresql.org/docs/current/queries-table-expressions.html
  - type: course
    title: 'SQLBolt'
    url: https://sqlbolt.com/
---

## Put tables together

```sql
-- customers: Ana(1), Luis(2), Eva(3)    orders: (10,cust 1), (11,cust 1), (12,cust 2)

-- INNER JOIN: only customers that have orders
SELECT c.name, o.id
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12

-- LEFT JOIN: all customers, even without orders
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12, Eva NULL

-- Find customers with no orders
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- Eva
```

```figure
type: compare
caption: "INNER or LEFT?"
columns:
  - title: "INNER JOIN"
    items:
      - "Only rows with a match"
      - "Customers without orders disappear"
      - "Most common"
  - title: "LEFT JOIN"
    items:
      - "All rows from the left table"
      - "Missing side becomes NULL"
      - "Good to find gaps"
```

```figure
type: flow
caption: "How a join works."
items:
  - label: "Left table"
    note: "customers."
    icon: database
  - label: "ON condition"
    note: "customer_id = id."
    icon: gear
  - label: "Result"
    note: "Matched rows side by side."
    icon: check
```

`RIGHT` and `FULL` joins exist, but you can usually rewrite them with `LEFT`. Use the same condition on indexed columns to keep joins fast.

## Common mistakes

- Forgetting the `ON` condition, which creates a huge cross product.
- Filtering the right table in `WHERE` after a `LEFT JOIN`, which turns it into an `INNER JOIN`. Put it in `ON`.
- Joining on columns without an index.

## Try it yourself

With customers and orders, list customers with no orders, then count orders per customer.
