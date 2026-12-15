---
title: 'CAP and consistency'
summary: 'The CAP theorem says that when a network split happens, a system must choose between staying consistent and staying available.'
resources:
  - type: article
    title: 'CAP theorem'
    url: https://en.wikipedia.org/wiki/CAP_theorem
  - type: book
    title: 'Designing Data-Intensive Applications'
    url: https://dataintensive.net/
---

## Correct or always answering?

```text
CAP theorem: when the network splits (a Partition), you must choose

C  Consistency:  every read sees the latest write
A  Availability: every request gets an answer
P  Partition tolerance: the system keeps working when nodes cannot talk

Networks DO fail, so P is a given. The real choice during a partition:
CP  refuse or wait to stay correct   (bank balance, inventory, leader election)
AP  answer with maybe-stale data     (social feed, likes, shopping cart, DNS)

Example: two data centers lose their link
 - CP system: the smaller side stops accepting writes, no conflicts
 - AP system: both sides accept writes, then merge later (conflict rules needed)

Consistency levels you will meet
- Strong:        read always sees the latest write (slower, may be unavailable)
- Eventual:      replicas converge "soon" if no new writes
- Read-your-writes, monotonic reads: useful middle ground

-- Tunable (Cassandra): quorum = majority
-- W + R > N  -> strong reads (N=3, W=2, R=2)
```

```figure
type: compare
caption: "During a partition."
columns:
  - title: "CP: consistent"
    items:
      - "May refuse requests"
      - "Never shows wrong data"
      - "Money, stock, locks"
  - title: "AP: available"
    items:
      - "Always answers"
      - "May show stale data"
      - "Feeds, likes, carts"
```

```figure
type: layers
caption: "Consistency levels."
items:
  - label: "Strong"
    note: "Latest write always."
    icon: lock
  - label: "Read-your-writes"
    note: "You see your own changes."
    icon: user
  - label: "Eventual"
    note: "Converges over time."
    icon: cloud
```

## Common mistakes

- Thinking you can pick all three of C, A and P.
- Using strong consistency everywhere, even for likes.
- Using eventual consistency for money.

## Try it yourself

For five features of a shop (cart, payment, reviews, stock, search), choose CP or AP and explain why.
