---
title: 'Schema migrations'
summary: 'A migration is a versioned script that changes your database structure. Saved in Git and run in order, it keeps every environment the same.'
resources:
  - type: docs
    title: 'Alembic migrations'
    url: https://alembic.sqlalchemy.org/
  - type: docs
    title: 'Prisma data guide'
    url: https://www.prisma.io/dataguide
---

## Version control for the schema

```sql
-- migrations/001_create_users.sql
CREATE TABLE users (
  id    BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

-- migrations/002_add_name.sql
ALTER TABLE users ADD COLUMN name TEXT;

-- Safe way to add a required column to a big table (3 steps, 3 deploys):
-- 1) add the column as NULL-able
ALTER TABLE users ADD COLUMN country TEXT;
-- 2) fill old rows in small batches
UPDATE users SET country = 'ES' WHERE country IS NULL AND id BETWEEN 1 AND 10000;
-- 3) then make it required
ALTER TABLE users ALTER COLUMN country SET NOT NULL;
```

```figure
type: flow
caption: "How migrations run."
items:
  - label: "Write script"
    note: "001, 002, 003."
    icon: file
  - label: "Commit to Git"
    note: "Reviewed like code."
    icon: code
  - label: "Run in order"
    note: "Tool tracks which ran."
    icon: gear
  - label: "Same schema everywhere"
    note: "Dev, test, prod."
    icon: check
```

```figure
type: layers
caption: "Common tools."
items:
  - label: "Prisma, Drizzle"
    note: "JavaScript and TypeScript."
    icon: code
  - label: "Alembic, Django"
    note: "Python."
    icon: code
  - label: "Flyway, Liquibase"
    note: "Java and generic."
    icon: gear
```

## Common mistakes

- Editing a migration that already ran in production. Add a new one instead.
- Locking a huge table with a heavy change in peak hours.
- Changing the database by hand, so environments drift apart.

## Try it yourself

Create two migrations for a blog: `posts`, then a `published_at` column. Run them from an empty database.
