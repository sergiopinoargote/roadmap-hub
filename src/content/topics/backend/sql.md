---
title: 'SQL'
summary: 'SQL is the language to ask a relational database questions. You describe what you want, and the database finds the best way to get it.'
resources:
  - type: course
    title: 'SQLBolt'
    url: https://sqlbolt.com/
  - type: course
    title: 'SQL tutorial'
    url: https://www.w3schools.com/sql/
---

## Ask the database

A query reads like a sentence: select these columns, from this table, where this is true, grouped and sorted like this.

```sql
SELECT u.name, COUNT(o.id) AS orders, SUM(o.total) AS spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.created_at >= '2026-01-01'
GROUP BY u.id, u.name
HAVING SUM(o.total) > 100
ORDER BY spent DESC
LIMIT 10;
```

```figure
type: flow
caption: "Order of thinking."
items:
  - label: "FROM / JOIN"
    note: "Which tables."
    icon: database
  - label: "WHERE"
    note: "Which rows."
    icon: gear
  - label: "GROUP BY"
    note: "Make groups."
    icon: box
  - label: "SELECT, ORDER BY"
    note: "What to show."
    icon: check
```

```figure
type: compare
caption: "WHERE or HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filters rows"
      - "Runs before grouping"
      - "Use for plain conditions"
  - title: "HAVING"
    items:
      - "Filters groups"
      - "Runs after grouping"
      - "Use with COUNT, SUM, AVG"
```

## Common mistakes

- Building queries by joining user text into the string. Use parameters instead.
- `SELECT *` on big tables. Ask for only the columns you need.
- Forgetting `WHERE` in `UPDATE` or `DELETE` and changing every row.

## Try it yourself

Write a query for the 5 customers with the most orders this year, showing name and count.
