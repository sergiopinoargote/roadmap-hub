---
title: 'Transactions and ACID'
summary: 'A transaction groups several steps into one unit: all of them happen, or none do. This keeps your data correct when things fail.'
resources:
  - type: docs
    title: 'Transactions'
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## All or nothing

Imagine a bank transfer. If the money leaves account 1 but the server crashes before arriving in account 2, money has vanished. A transaction prevents that.

```sql
-- Move 100 from account 1 to account 2: both steps or none
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;          -- make it permanent

-- If something fails in the middle:
ROLLBACK;        -- undo everything since BEGIN
```

```figure
type: layers
caption: "ACID: the four promises."
items:
  - label: "Atomicity"
    note: "All steps or none."
    icon: check
  - label: "Consistency"
    note: "Rules stay valid."
    icon: lock
  - label: "Isolation"
    note: "Parallel work does not mix."
    icon: gear
  - label: "Durability"
    note: "Committed data survives a crash."
    icon: database
```

```figure
type: flow
caption: "Life of a transaction."
items:
  - label: "BEGIN"
    note: "Start."
    icon: terminal
  - label: "Steps"
    note: "Several changes."
    icon: code
  - label: "COMMIT"
    note: "Save all."
    icon: check
  - label: "ROLLBACK"
    note: "Or undo all."
    icon: warning
```

## Common mistakes

- Doing related changes without a transaction.
- Keeping a transaction open for a long time, which holds locks.
- Calling a slow external API inside a transaction.

## Try it yourself

Do the transfer above, then repeat it but `ROLLBACK` after the first `UPDATE`. Check the balances.
