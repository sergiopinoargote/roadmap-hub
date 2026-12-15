---
title: 'Replication and scaling'
summary: 'Replication keeps copies of your database on other servers. It gives you backup, higher availability and more read capacity.'
resources:
  - type: docs
    title: 'High availability'
    url: https://www.postgresql.org/docs/current/high-availability.html
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Same data, more servers

```javascript
# Postgres streaming replication (idea)
# primary (writes)  --->  replica 1 (reads)
#                   --->  replica 2 (reads)

# App: send writes to the primary, reads to a replica
const writeDb = new Pool({ host: 'db-primary' });
const readDb  = new Pool({ host: 'db-replica' });

await writeDb.query('INSERT INTO posts (title) VALUES ($1)', ['Hello']);
const { rows } = await readDb.query('SELECT * FROM posts ORDER BY id DESC LIMIT 10');
// Careful: the replica may be a few ms behind (replication lag).
// Right after a write, read from the primary if the user must see it.
```

```figure
type: flow
caption: "Primary and replicas."
items:
  - label: "Write"
    note: "Goes to the primary."
    icon: database
  - label: "Copy"
    note: "Changes stream to replicas."
    icon: cloud
  - label: "Read"
    note: "Served by replicas."
    icon: browser
  - label: "Failover"
    note: "A replica becomes primary."
    icon: warning
```

```figure
type: compare
caption: "Sync or async?"
columns:
  - title: "Asynchronous"
    items:
      - "Fast writes"
      - "Replica may lag"
      - "May lose last writes on crash"
  - title: "Synchronous"
    items:
      - "Replica confirms first"
      - "No data loss"
      - "Slower writes"
```

Replication is **not** a backup: a bad `DELETE` is copied to every replica instantly.

## Common mistakes

- Reading from a replica right after a write and getting old data.
- Thinking replicas replace backups.
- Never testing failover.

## Try it yourself

Run a primary and a replica with Docker and check that a row inserted in one shows up in the other.
