---
title: 'Explaining trade-offs'
summary: 'There is no perfect design, only trade-offs. Good engineers name what they gain and what they give up, and write the reason down.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Choose with open eyes

```text
Every design is a trade-off. Name it, choose, and explain why.

Latency   <->  Throughput        (batching raises throughput, adds delay)
Consistency <-> Availability     (CAP)
Read speed <-> Write speed       (indexes and caches speed reads, slow writes)
Simplicity <-> Flexibility       (monolith vs microservices)
Cost       <->  Performance      (more replicas, more money)
Time to build <-> Quality        (ship now, pay down debt later)

Decision record (ADR), keep it short
Title:     Use PostgreSQL for orders
Context:   ~200 writes/s, need transactions and reporting, team knows SQL
Options:   PostgreSQL | DynamoDB | MongoDB
Decision:  PostgreSQL
Why:       ACID, rich queries, simple operations; DynamoDB would need data model rework
Cost:      Vertical scaling limit; revisit above ~5,000 writes/s or add read replicas

Process: 1) requirements and numbers  2) simplest design that meets them
3) find the bottleneck  4) improve it, state what you gave up  5) write it down.
```

```figure
type: compare
caption: "Same problem, two choices."
columns:
  - title: "Add a cache"
    items:
      - "Faster reads"
      - "Possible stale data"
      - "Extra system to run"
  - title: "Read from the database"
    items:
      - "Always fresh"
      - "Slower under load"
      - "Simpler"
```

```figure
type: flow
caption: "How to decide."
items:
  - label: "Requirements"
    note: "Numbers first."
    icon: file
  - label: "Simplest design"
    note: "That meets them."
    icon: box
  - label: "Find the bottleneck"
    note: "Measure."
    icon: warning
  - label: "Record the choice"
    note: "Why and what it costs."
    icon: check
```

## Common mistakes

- Presenting one option as if it had no downside.
- Optimizing something that is not the bottleneck.
- Not writing down why, so nobody can revisit it later.

## Try it yourself

Pick one past technical decision and write a five-line decision record with its cost.
