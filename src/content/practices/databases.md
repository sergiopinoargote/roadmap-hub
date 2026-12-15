---
title: Databases
summary: Model data carefully, query it safely and keep it fast as it grows.
order: 8
---

The database usually outlives the application code. A good structure early on saves painful migrations later.

## Model the data first

Write down the things you store and how they relate before creating tables. Give every table a primary key. Use foreign keys so the database itself refuses data that points at nothing.

## Normalise, then denormalise on purpose

Store each fact once. If a customer's address appears in ten tables, ten places can get out of date. Duplicate data deliberately only when you've measured that you need to, for example for a slow report.

## Choose types carefully

Use real types: `timestamp` for dates, `numeric` for money, `boolean` for flags. Storing everything as text makes validation and sorting harder.

## Add indexes where you search

An index makes lookups on a column fast, but slows writes and takes space. Index columns used in `WHERE`, `JOIN` and `ORDER BY` for frequent queries, and check with `EXPLAIN` that the database uses them.

```sql
CREATE INDEX orders_customer_id_idx ON orders (customer_id);
```

## Query safely

Always use parameters instead of building SQL from strings. Select only the columns you need, and avoid running one query per row in a loop. Fetch related rows with a join or a single batched query.

## Use transactions

Group steps that must succeed or fail together, like moving money between accounts, in one transaction so you never end up with half a change.

## Change the schema with migrations

Keep every schema change in a versioned migration file in Git. Make changes in small, reversible steps so you can deploy without downtime.

## Back up and test the restore

A backup you've never restored is only a hope. Schedule backups and practise recovering from them.
