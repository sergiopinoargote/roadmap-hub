---
title: 'Isolation levels'
summary: 'Isolation defines what a transaction can see while others run at the same time. Stronger levels are safer and a bit slower.'
resources:
  - type: docs
    title: 'Transaction isolation'
    url: https://www.postgresql.org/docs/current/transaction-iso.html
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Two people, one table

Two transactions run together. Can one see the half-finished changes of the other? Isolation levels answer that.

```sql
-- Postgres: choose the level for a transaction
BEGIN ISOLATION LEVEL REPEATABLE READ;
  SELECT balance FROM accounts WHERE id = 1;   -- 500
  -- another session changes it to 300 and commits
  SELECT balance FROM accounts WHERE id = 1;   -- still 500 here
COMMIT;

-- READ COMMITTED (default in Postgres): the second SELECT would show 300
-- SERIALIZABLE: behaves as if transactions ran one after another;
--               be ready to retry on a serialization error
```

```figure
type: layers
caption: "Levels, from weak to strong."
items:
  - label: "Read uncommitted"
    note: "May see unsaved data."
    icon: warning
  - label: "Read committed"
    note: "Only saved data. Common default."
    icon: check
  - label: "Repeatable read"
    note: "Same rows give same values."
    icon: lock
  - label: "Serializable"
    note: "As if one at a time."
    icon: gear
```

```figure
type: compare
caption: "Weak or strong?"
columns:
  - title: "Weak levels"
    items:
      - "More speed"
      - "More anomalies"
      - "Fine for reports"
  - title: "Strong levels"
    items:
      - "Safer results"
      - "May abort and need retry"
      - "Use for money and stock"
```

Typical anomalies: **dirty read** (see unsaved data), **non-repeatable read** (a value changes in the same transaction), **phantom** (new rows appear).

## Common mistakes

- Assuming the default level protects against every race.
- Using `SERIALIZABLE` without code to retry.
- Reading a value, calculating in code, then writing, which hides a race. Do it in one SQL statement.

## Try it yourself

Open two terminals and reproduce a non-repeatable read at `READ COMMITTED`, then see it vanish at `REPEATABLE READ`.
