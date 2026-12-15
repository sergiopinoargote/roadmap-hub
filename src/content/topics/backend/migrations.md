---
title: 'Schema migrations'
summary: 'A migration is a versioned script that changes the database structure. It keeps every environment in the same shape as the code.'
resources:
  - type: docs
    title: 'Alembic migrations'
    url: https://alembic.sqlalchemy.org/
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
---

## Version control for your database

Never change a production database by hand. Write each change as a numbered **migration** file, commit it, and run it automatically on every environment.

```sql
-- migrations/003_add_phone_to_users.sql  (up)
ALTER TABLE users ADD COLUMN phone TEXT;

-- migrations/003_add_phone_to_users.down.sql  (undo)
ALTER TABLE users DROP COLUMN phone;

-- Safe way to rename a column (several releases):
-- 1) add the new column and write to both
-- 2) copy old data into the new column
-- 3) read from the new column
-- 4) drop the old column later
```

```figure
type: flow
caption: "How migrations run."
items:
  - label: "Write a migration"
    note: "Small and numbered."
    icon: file
  - label: "Run on dev"
    note: "Test it first."
    icon: terminal
  - label: "Run on production"
    note: "Same file, same order."
    icon: database
  - label: "Recorded"
    note: "The database remembers which ran."
    icon: check
```

```figure
type: compare
caption: "Safe or risky change?"
columns:
  - title: "Safe"
    items:
      - "Add a nullable column"
      - "Add a table"
      - "Add an index concurrently"
  - title: "Risky"
    items:
      - "Rename or drop a column"
      - "Change a column type"
      - "Lock a huge table"
```

## Common mistakes

- Editing a migration that already ran. Add a new one instead.
- Dropping a column while old code still reads it.
- Not testing the migration with real-sized data.

## Try it yourself

Write a migration that adds an `archived` boolean to `posts` with a default of false, plus the one that undoes it.
