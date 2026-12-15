---
title: 'Query plans'
summary: 'A query plan shows how the database will run your SQL. EXPLAIN lets you see it, so you fix slow queries with evidence, not guesses.'
resources:
  - type: docs
    title: 'Using EXPLAIN'
    url: https://www.postgresql.org/docs/current/using-explain.html
  - type: course
    title: 'Use the Index, Luke'
    url: https://use-the-index-luke.com/
---

## Look inside the query

```sql
EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 10;

-- Reading it (Postgres):
-- Seq Scan on orders  (cost=0.00..18334.00 rows=5 ...)   <- reads the whole table: slow
--   Filter: (customer_id = 42)
-- Execution Time: 85.2 ms

CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at DESC);

-- Index Scan using idx_orders_cust_date on orders (cost=0.42..8.5 rows=5 ...)
-- Execution Time: 0.09 ms     <- the plan changed, the query is fast
```

```figure
type: flow
caption: "Slow query routine."
items:
  - label: "Find the slow query"
    note: "From logs or monitoring."
    icon: warning
  - label: "EXPLAIN ANALYZE"
    note: "See the plan."
    icon: terminal
  - label: "Fix"
    note: "Index or rewrite."
    icon: gear
  - label: "Measure again"
    note: "Confirm the gain."
    icon: check
```

```figure
type: compare
caption: "Two ways to read data."
columns:
  - title: "Seq Scan"
    items:
      - "Reads the whole table"
      - "OK for small tables"
      - "Red flag on big ones"
  - title: "Index Scan"
    items:
      - "Jumps to the rows"
      - "Fast for few rows"
      - "Needs a useful index"
```

Look at: scan type, estimated rows against real rows, sort steps, and total time.

## Common mistakes

- Tuning without `EXPLAIN`. Measure first.
- Testing on a tiny table. Plans change with data size.
- Adding indexes the planner never uses. Keep statistics fresh with `ANALYZE`.

## Try it yourself

Run `EXPLAIN ANALYZE` on a query, add an index, and compare the plan and the time.
