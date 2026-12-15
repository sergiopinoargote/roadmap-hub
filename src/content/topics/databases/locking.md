---
title: 'Concurrency and locking'
summary: 'Locks stop two transactions from changing the same data at once. Pessimistic locking waits; optimistic locking checks at the end.'
resources:
  - type: docs
    title: 'Explicit locking'
    url: https://www.postgresql.org/docs/current/explicit-locking.html
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Avoid stepping on each other

```sql
-- Pessimistic: lock the row while you work on it
BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;   -- others wait here
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;                                               -- lock released

-- Optimistic: no lock, check a version when saving
UPDATE products
SET stock = 4, version = version + 1
WHERE id = 7 AND version = 12;     -- 0 rows updated => someone else changed it, retry

-- Skip locked rows (job queues)
SELECT id FROM jobs WHERE status = 'new'
ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;
```

```figure
type: compare
caption: "Pessimistic or optimistic?"
columns:
  - title: "Pessimistic (FOR UPDATE)"
    items:
      - "Lock first, then work"
      - "Others wait"
      - "Good when conflicts are common"
  - title: "Optimistic (version column)"
    items:
      - "No lock, check on save"
      - "Retry on conflict"
      - "Good when conflicts are rare"
```

```figure
type: flow
caption: "A deadlock."
items:
  - label: "A locks row 1"
    note: "Then wants row 2."
    icon: lock
  - label: "B locks row 2"
    note: "Then wants row 1."
    icon: lock
  - label: "Both wait"
    note: "Nobody moves."
    icon: warning
  - label: "DB aborts one"
    note: "You retry."
    icon: gear
```

Avoid deadlocks by always locking rows in the same order, and keep transactions short.

## Common mistakes

- Reading a value, then updating it later without any lock or version check.
- Long transactions that hold locks while a user thinks.
- Not handling the deadlock error with a retry.

## Try it yourself

In two terminals, run `SELECT ... FOR UPDATE` on the same row and watch the second one wait.
