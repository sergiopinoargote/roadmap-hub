---
title: 'Choosing data types'
summary: 'Each column has a type. A good type saves space, rejects bad data and keeps results correct, especially for money and dates.'
resources:
  - type: docs
    title: 'Data types'
    url: https://www.postgresql.org/docs/current/datatype.html
  - type: docs
    title: 'SQLite datatypes'
    url: https://www.sqlite.org/datatype3.html
---

## Pick the right type

```sql
CREATE TABLE products (
  id         BIGINT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,   -- text with a limit
  price      NUMERIC(10,2) NOT NULL,  -- exact decimals: use for money
  stock      INTEGER DEFAULT 0,       -- whole number
  active     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  details    JSON                     -- flexible extra data
);

-- Wrong for money: 0.1 + 0.2 = 0.30000000000000004 with FLOAT
-- Right: NUMERIC(10,2) keeps cents exact
```

```figure
type: layers
caption: "Common types."
items:
  - label: "INTEGER / BIGINT"
    note: "Whole numbers."
    icon: code
  - label: "NUMERIC(p,s)"
    note: "Exact decimals, for money."
    icon: gear
  - label: "TEXT / VARCHAR"
    note: "Words."
    icon: file
  - label: "BOOLEAN"
    note: "True or false."
    icon: check
  - label: "TIMESTAMP"
    note: "Date and time."
    icon: gear
```

```figure
type: compare
caption: "FLOAT or NUMERIC for money?"
columns:
  - title: "FLOAT"
    items:
      - "Fast, but approximate"
      - "Rounding surprises"
      - "Fine for measurements"
  - title: "NUMERIC"
    items:
      - "Exact decimals"
      - "Correct cents"
      - "Use for prices and balances"
```

## Common mistakes

- Storing dates as text. You lose sorting and date math.
- Using `FLOAT` for money.
- Using `INTEGER` for IDs that may pass two billion. Use `BIGINT`.

## Try it yourself

Compare `0.1 + 0.2` as `FLOAT` and as `NUMERIC` in your database.
