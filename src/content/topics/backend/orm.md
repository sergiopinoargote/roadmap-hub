---
title: 'ORMs and query builders'
summary: 'An ORM lets you work with database rows as objects in your language. It writes much of the SQL for you and protects against some mistakes.'
resources:
  - type: docs
    title: 'Prisma documentation'
    url: https://www.prisma.io/docs
  - type: docs
    title: 'SQLAlchemy'
    url: https://docs.sqlalchemy.org/
---

## Objects instead of SQL strings

An **ORM** (Object-Relational Mapper) maps tables to models. You call methods like `findUnique` and the library builds the SQL, with safe parameters.

```js
// Prisma schema
model User {
  id     Int     @id @default(autoincrement())
  email  String  @unique
  orders Order[]
}
model Order {
  id     Int  @id @default(autoincrement())
  total  Int
  user   User @relation(fields: [userId], references: [id])
  userId Int
}

// Code: no SQL strings, and the types are checked
const user = await prisma.user.findUnique({
  where: { email: 'ana@example.com' },
  include: { orders: { where: { total: { gt: 100 } } } },
});
```

```figure
type: flow
caption: "What the ORM does."
items:
  - label: "Your code"
    note: "Calls a method."
    icon: code
  - label: "ORM"
    note: "Builds the SQL."
    icon: gear
  - label: "Database"
    note: "Runs the query."
    icon: database
  - label: "Objects back"
    note: "Typed results."
    icon: check
```

```figure
type: compare
caption: "ORM or raw SQL?"
columns:
  - title: "ORM"
    items:
      - "Less repeated code"
      - "Types and migrations"
      - "Safe parameters by default"
  - title: "Raw SQL"
    items:
      - "Full control"
      - "Best for complex reports"
      - "You must watch for injection"
```

## Common mistakes

- The N+1 problem: running one query per row in a loop. Use `include` or a join.
- Loading every column and row when you need a few.
- Never reading the SQL it generates.

## Try it yourself

Turn on query logging, run a loop that loads users and their orders, and count how many queries it sent. Then fix it.
