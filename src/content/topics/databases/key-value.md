---
title: 'Key-value stores'
summary: 'A key-value store works like a giant dictionary: give a key, get a value, very fast. Redis keeps it in memory.'
resources:
  - type: docs
    title: 'Redis documentation'
    url: https://redis.io/docs/latest/
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Look up by key

```bash
# Redis: key -> value, in memory
SET session:abc123 '{"userId":7}' EX 3600     # expires in 1 hour
GET session:abc123

INCR page:home:views                            # atomic counter
HSET user:7 name Ana city Madrid                # a small hash (fields)
HGETALL user:7

LPUSH queue:emails job1                         # lists as queues
SADD online:users 7 9 12                        # sets
ZADD leaderboard 1500 ana 1320 luis             # sorted set for rankings
ZREVRANGE leaderboard 0 2 WITHSCORES            # top 3
```

```figure
type: layers
caption: "What people use Redis for."
items:
  - label: "Cache"
    note: "Fast copies of data."
    icon: box
  - label: "Sessions"
    note: "Who is logged in."
    icon: user
  - label: "Counters and limits"
    note: "Rate limiting."
    icon: gear
  - label: "Queues and rankings"
    note: "Lists and sorted sets."
    icon: database
```

```figure
type: compare
caption: "Key-value or SQL?"
columns:
  - title: "Key-value"
    items:
      - "Only lookup by key"
      - "Extremely fast"
      - "No joins or rich queries"
  - title: "SQL database"
    items:
      - "Query by any column"
      - "Joins and transactions"
      - "Slower than memory"
```

Since data is in memory, it can be lost on a restart unless you turn on persistence. Treat Redis as a helper, not as your only copy of important data.

## Common mistakes

- Storing important data only in Redis with no persistence.
- Keys without a clear pattern like `user:7:profile`.
- Never setting an expiry, so memory fills up.

## Try it yourself

Install Redis, store a session with a 60-second expiry and watch it disappear.
