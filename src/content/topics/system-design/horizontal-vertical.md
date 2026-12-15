---
title: 'Horizontal and vertical scaling'
summary: 'Vertical scaling makes one machine bigger. Horizontal scaling adds more machines. Horizontal scales further but needs stateless servers.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## Bigger or more?

```javascript
Vertical scaling (scale UP): a bigger machine
   4 CPU, 16 GB   ->   32 CPU, 256 GB
   + Simple, no code change          - Has a ceiling and costs more per unit
   - One machine = one point of failure

Horizontal scaling (scale OUT): more machines
   [App]   ->   [App] [App] [App] [App]  behind a load balancer
   + Almost no ceiling, survives a failed machine
   - Needs stateless apps, shared storage and more operations work

// Stateless means: any server can answer any request
// BAD: user session stored in this server's memory
const sessions = new Map();
// GOOD: session in a shared store (Redis) or in a signed token (JWT)
await redis.set(`session:${id}`, JSON.stringify(data), 'EX', 3600);

Rule of thumb: scale up first (easy), design to scale out when you approach the limit.
```

```figure
type: compare
caption: "Up or out?"
columns:
  - title: "Vertical (up)"
    items:
      - "Simple, no code change"
      - "Hardware has a limit"
      - "Single point of failure"
  - title: "Horizontal (out)"
    items:
      - "Almost unlimited growth"
      - "Survives a machine failure"
      - "Needs stateless design"
```

```figure
type: flow
caption: "Scaling out."
items:
  - label: "Users"
    note: "Many requests."
    icon: user
  - label: "Load balancer"
    note: "Spreads them."
    icon: gear
  - label: "Many app servers"
    note: "Identical copies."
    icon: server
  - label: "Shared database or cache"
    note: "One truth."
    icon: database
```

## Common mistakes

- Keeping sessions in one server's memory.
- Scaling the app but forgetting the database is the bottleneck.
- Scaling out before measuring what is slow.

## Try it yourself

Make a small app stateless by moving its session data into Redis, then run two copies.
