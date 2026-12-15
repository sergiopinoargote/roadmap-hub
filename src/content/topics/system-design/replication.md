---
title: 'Replication'
summary: 'Replication keeps copies of your data on several servers. It improves availability and read speed, but copies can lag behind the leader.'
resources:
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
---

## Copies for safety and speed

```javascript
Replication: keep copies of the data on several servers

Leader (primary)  --writes-->  Followers (replicas) copy every change
      |                            |         |
   all writes               read queries spread across replicas

Synchronous:   leader waits for a replica to confirm  -> safe, slower
Asynchronous:  leader answers at once, replicas catch up -> fast, may lose last writes on crash

// Read-write split (pseudo-code)
const writeDb = connect(process.env.PRIMARY_URL);
const readDb  = connect(process.env.REPLICA_URL);
await writeDb.query('INSERT INTO orders ...');
const orders = await readDb.query('SELECT * FROM orders WHERE user_id = $1', [id]);

// Replication lag: right after a write, a replica may not have it yet
// Fix: read your own recent writes from the leader

Failover: if the leader dies, promote a follower to leader (automatically, with monitoring).
Benefits: availability, read scale, backups without load. Not a backup by itself:
a bad DELETE is replicated too.
```

```figure
type: flow
caption: "Leader and followers."
items:
  - label: "Writes"
    note: "Go to the leader."
    icon: user
  - label: "Leader"
    note: "Source of truth."
    icon: database
  - label: "Replication"
    note: "Changes are copied."
    icon: cloud
  - label: "Followers"
    note: "Serve reads, can take over."
    icon: server
```

```figure
type: compare
caption: "Sync or async?"
columns:
  - title: "Synchronous"
    items:
      - "Replica confirms before success"
      - "No data loss"
      - "Slower writes"
  - title: "Asynchronous"
    items:
      - "Fast writes"
      - "Replicas may lag"
      - "Last writes can be lost on crash"
```

## Common mistakes

- Reading from a replica right after a write and seeing old data.
- Thinking replication replaces backups.
- Never testing failover until a real failure.

## Try it yourself

Set up a PostgreSQL primary and one replica with Docker, write on one and read on the other.
