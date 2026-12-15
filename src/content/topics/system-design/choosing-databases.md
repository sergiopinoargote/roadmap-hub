---
title: 'Choosing a database'
summary: 'No database is best for everything. Choose by the shape of your data, your queries and the guarantees you need. When unsure, start with a relational database.'
resources:
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
---

## Pick the tool for the job

```sql
Pick the database by the shape of the data and the questions you ask

Relational (PostgreSQL, MySQL)   tables, joins, transactions (ACID)
   Use for: orders, payments, users, anything with relations and rules
Document (MongoDB)               JSON-like documents, flexible schema
   Use for: catalogs, content, data read as one whole object
Key-value (Redis, DynamoDB)      get/set by key, very fast
   Use for: sessions, caches, counters, leaderboards
Wide-column (Cassandra)          huge write volume, spread across many nodes
   Use for: time series, logs, IoT events
Graph (Neo4j)                    nodes and relationships
   Use for: social networks, recommendations, fraud rings
Search (Elasticsearch)           full-text search and filters
Object storage (S3)              big files: images, video, backups

-- Relational example: money must never be half-moved
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 1;
UPDATE accounts SET balance = balance + 50 WHERE id = 2;
COMMIT;                -- both happen, or neither

Default advice: start with PostgreSQL. Add others only when a real need appears.
```

```figure
type: layers
caption: "Main families."
items:
  - label: "Relational"
    note: "Tables, joins, ACID."
    icon: database
  - label: "Document"
    note: "Flexible JSON objects."
    icon: file
  - label: "Key-value"
    note: "Fast lookups by key."
    icon: box
  - label: "Wide-column and graph"
    note: "Special scale or shape."
    icon: gear
  - label: "Search and object storage"
    note: "Text search, big files."
    icon: cloud
```

```figure
type: compare
caption: "SQL or NoSQL?"
columns:
  - title: "Relational (SQL)"
    items:
      - "Strong rules and transactions"
      - "Powerful queries"
      - "Scaling out is harder"
  - title: "NoSQL"
    items:
      - "Flexible and scales out"
      - "Simple access patterns"
      - "Fewer guarantees, less querying"
```

## Common mistakes

- Picking a trendy database before knowing the queries.
- Using one database for every job, such as storing videos in it.
- Ignoring operations: backups, upgrades and monitoring.

## Try it yourself

List the data and the five most common queries of a shop, then choose a database for each part.
