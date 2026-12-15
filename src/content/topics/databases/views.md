---
title: 'Views and stored logic'
summary: 'A view is a saved query that behaves like a table. It simplifies complex queries and can hide columns you do not want to share.'
resources:
  - type: docs
    title: 'CREATE VIEW'
    url: https://www.postgresql.org/docs/current/sql-createview.html
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
---

## A name for a query

```sql
-- A view is a saved query
CREATE VIEW active_customers AS
SELECT id, name, email
FROM customers
WHERE active = TRUE;

SELECT * FROM active_customers WHERE name LIKE 'A%';   -- use it like a table

-- Hide sensitive columns: give an app access to the view, not the table
GRANT SELECT ON active_customers TO reporting_user;

-- Materialized view: stores the result, refresh when needed (Postgres)
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT date_trunc('month', created_at) AS month, SUM(total) AS revenue
FROM orders GROUP BY 1;

REFRESH MATERIALIZED VIEW monthly_sales;
```

```figure
type: compare
caption: "View or materialized view?"
columns:
  - title: "View"
    items:
      - "Runs the query each time"
      - "Always up to date"
      - "Same cost as the query"
  - title: "Materialized view"
    items:
      - "Stores the result"
      - "Fast to read"
      - "Must be refreshed"
```

```figure
type: layers
caption: "Why use views."
items:
  - label: "Simplicity"
    note: "Hide long joins."
    icon: code
  - label: "Security"
    note: "Expose only some columns."
    icon: lock
  - label: "Stability"
    note: "Keep the interface when tables change."
    icon: gear
```

## Common mistakes

- Stacking views on views until nobody understands the real query.
- Expecting a normal view to be faster. It is not.
- Forgetting to refresh a materialized view.

## Try it yourself

Create a view that joins orders with customers, then query it with a `WHERE` filter.
