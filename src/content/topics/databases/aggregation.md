---
title: 'Grouping and aggregation'
summary: 'Aggregation turns many rows into one number: count, sum, average. GROUP BY makes one result per group.'
resources:
  - type: docs
    title: 'Aggregate functions'
    url: https://www.postgresql.org/docs/current/tutorial-agg.html
  - type: course
    title: 'SQLBolt'
    url: https://sqlbolt.com/
---

## Summaries

```sql
SELECT COUNT(*)            AS orders,
       SUM(total)          AS revenue,
       AVG(total)          AS average,
       MIN(total)          AS smallest,
       MAX(total)          AS largest
FROM orders;

-- One result row per group
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
GROUP BY customer_id
ORDER BY spent DESC;

-- WHERE filters rows BEFORE grouping, HAVING filters groups AFTER
SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE created_at >= '2025-01-01'
GROUP BY customer_id
HAVING SUM(total) > 500;
```

```figure
type: flow
caption: "Order of work."
items:
  - label: "FROM + WHERE"
    note: "Pick the rows."
    icon: database
  - label: "GROUP BY"
    note: "Make groups."
    icon: box
  - label: "Aggregate"
    note: "COUNT, SUM, AVG."
    icon: gear
  - label: "HAVING"
    note: "Filter groups."
    icon: check
```

```figure
type: compare
caption: "WHERE or HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filters single rows"
      - "Runs before grouping"
      - "Cannot use SUM or COUNT"
  - title: "HAVING"
    items:
      - "Filters groups"
      - "Runs after grouping"
      - "Can use SUM or COUNT"
```

## Common mistakes

- Selecting a column that is not in `GROUP BY` and not aggregated.
- Using `HAVING` for a condition that `WHERE` can do. `WHERE` is faster.
- `COUNT(column)` skips NULLs, `COUNT(*)` does not.

## Try it yourself

Find the total sales per month and keep only months above your chosen limit.
