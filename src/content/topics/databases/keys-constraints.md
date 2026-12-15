---
title: 'Keys and constraints'
summary: 'Keys identify rows and link tables. Constraints are rules the database enforces so bad data cannot get in.'
resources:
  - type: docs
    title: 'Constraints'
    url: https://www.postgresql.org/docs/current/ddl-constraints.html
  - type: docs
    title: 'PostgreSQL tutorial'
    url: https://www.postgresql.org/docs/current/tutorial.html
---

## Let the database guard your data

```sql
CREATE TABLE courses (
  id    INTEGER PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  grade      INTEGER CHECK (grade BETWEEN 0 AND 10),
  PRIMARY KEY (student_id, course_id)      -- one enrollment per pair
);

-- The database now refuses:
INSERT INTO enrollments VALUES (999, 1, 8);   -- no such student: FK error
INSERT INTO enrollments VALUES (1, 1, 15);    -- grade out of range: CHECK error
```

```figure
type: layers
caption: "Main constraints."
items:
  - label: "PRIMARY KEY"
    note: "Unique id of a row."
    icon: lock
  - label: "FOREIGN KEY"
    note: "Must match a row elsewhere."
    icon: database
  - label: "UNIQUE"
    note: "No duplicates."
    icon: check
  - label: "NOT NULL"
    note: "A value is required."
    icon: warning
  - label: "CHECK"
    note: "A custom rule."
    icon: gear
```

```figure
type: compare
caption: "Validate in code or in the database?"
columns:
  - title: "Only in app code"
    items:
      - "Another app can skip it"
      - "Bugs let bad data in"
      - "Hard to find later"
  - title: "Also constraints"
    items:
      - "Always enforced"
      - "Last line of defense"
      - "Self-documenting schema"
```

## Common mistakes

- No foreign keys "for speed", then finding orphan rows.
- Using an email as primary key. It can change; use a separate id.
- Forgetting `ON DELETE` behavior and getting errors or accidental cascades.

## Try it yourself

Add `UNIQUE` on email and a `CHECK` on age, then try to insert bad rows and read the errors.
