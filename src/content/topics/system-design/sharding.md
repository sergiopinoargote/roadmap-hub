---
title: 'Sharding and partitioning'
summary: 'Sharding splits one large dataset across several databases, so no single server holds everything. It scales writes and storage, at a high complexity cost.'
resources:
  - type: docs
    title: 'Sharding pattern'
    url: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Split by a key

```javascript
Sharding: split ONE big dataset across several databases

Users 1..4,000,000      -> shard A
Users 4,000,001..8M     -> shard B      (range)
shard = hash(user_id) % 4                (hash: spreads evenly)
shard = lookup_table[tenant_id]          (directory: flexible)

// Route a query to the right shard
const SHARDS = [dbA, dbB, dbC, dbD];
function shardFor(userId) { return SHARDS[hash(userId) % SHARDS.length]; }
const user = await shardFor(42).query('SELECT * FROM users WHERE id = $1', [42]);

Choose the shard key carefully
- High cardinality and even spread (user_id good; country bad: one country is huge)
- Most queries should hit ONE shard (include the key)
Costs
- Cross-shard joins and transactions are hard or slow
- Adding shards means moving data: use consistent hashing or many small virtual shards
- More operations work: backups, schema changes, monitoring per shard

Try first: indexes, caching, read replicas, bigger machine. Shard last.
```

```figure
type: flow
caption: "Routing a query."
items:
  - label: "Request"
    note: "Has a user id."
    icon: user
  - label: "Shard function"
    note: "hash(id) % N."
    icon: gear
  - label: "Right shard"
    note: "Holds that data."
    icon: database
  - label: "Result"
    note: "Back to the app."
    icon: check
```

```figure
type: layers
caption: "Shard strategies."
items:
  - label: "Range"
    note: "By ID or date ranges."
    icon: box
  - label: "Hash"
    note: "Even spread."
    icon: gear
  - label: "Directory"
    note: "A lookup table."
    icon: file
  - label: "Geography"
    note: "Region per shard."
    icon: globe
```

## Common mistakes

- A bad shard key that creates one hot, overloaded shard.
- Sharding too early, before trying indexes, caches and replicas.
- Queries that need data from many shards at once.

## Try it yourself

Write a function that maps 10 user ids to 3 shards and count how evenly they spread.
