---
title: 'SQL basics'
summary: 'SQL is the language to talk to a relational database. Four verbs cover most work: SELECT, INSERT, UPDATE and DELETE.'
resources:
  - type: course
    title: 'SQLBolt'
    url: https://sqlbolt.com/
  - type: course
    title: 'PostgreSQL exercises'
    url: https://pgexercises.com/
---

## Ask the database questions

A table is like a spreadsheet: columns are fields, rows are records. SQL says what you want, and the database decides how to get it.

```sql
-- Create a table
CREATE TABLE users (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE,
  age   INTEGER
);

-- Insert
INSERT INTO users (name, email, age) VALUES ('Ana', 'ana@mail.com', 28);

-- Read
SELECT name, age FROM users WHERE age >= 18 ORDER BY age DESC LIMIT 10;

-- Update (always with WHERE!)
UPDATE users SET age = 29 WHERE email = 'ana@mail.com';

-- Delete (always with WHERE!)
DELETE FROM users WHERE id = 3;
```

```figure
type: layers
caption: "The four main commands (CRUD)."
items:
  - label: "INSERT"
    note: "Create a row."
    icon: file
  - label: "SELECT"
    note: "Read rows."
    icon: browser
  - label: "UPDATE"
    note: "Change rows."
    icon: gear
  - label: "DELETE"
    note: "Remove rows."
    icon: warning
```

```figure
type: flow
caption: "Order of a SELECT in your head."
items:
  - label: "FROM"
    note: "Which table."
    icon: database
  - label: "WHERE"
    note: "Keep matching rows."
    icon: check
  - label: "SELECT"
    note: "Pick columns."
    icon: code
  - label: "ORDER BY / LIMIT"
    note: "Sort and cut."
    icon: gear
```

## Common mistakes

- `UPDATE` or `DELETE` without `WHERE` changes every row.
- Using `SELECT *` in production code instead of naming columns.
- Building SQL by joining strings with user input. Use parameters to avoid injection.

## Try it yourself

Create a `products` table, insert five rows, and write a query for the three most expensive ones.
