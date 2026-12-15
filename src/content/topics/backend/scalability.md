---
title: 'Scalability'
summary: 'Scalability is the ability to handle more users by adding resources, without rewriting everything.'
resources:
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## More users, same speed

A single server has limits. To grow, you can make it bigger, or add more servers and share the work with a **load balancer**.

```text
Vertical scaling    a bigger server               simple, has a ceiling
Horizontal scaling  more servers behind a balancer  no ceiling, needs stateless apps

        +--> app 1 --+
user -> load balancer -+--> app 2 --+--> database (+ read replicas)
        +--> app 3 --+        |
                              +--> cache, queue
```

```figure
type: flow
caption: "A scalable request path."
items:
  - label: "Load balancer"
    note: "Spreads requests."
    icon: server
  - label: "App servers"
    note: "Identical and stateless."
    icon: gear
  - label: "Cache and queue"
    note: "Take load off the database."
    icon: box
  - label: "Database"
    note: "Replicas for reads."
    icon: database
```

```figure
type: compare
caption: "Vertical or horizontal?"
columns:
  - title: "Vertical"
    items:
      - "Bigger machine"
      - "Easy, no code changes"
      - "Has a limit and a single point of failure"
  - title: "Horizontal"
    items:
      - "More machines"
      - "Almost no limit"
      - "App must be stateless"
```

Usually the database is the first bottleneck. Add indexes and a cache before adding servers.

## Common mistakes

- Optimizing for millions of users before having ten.
- Storing sessions or files on one app server. Move them to a shared store.
- Guessing. Measure the real bottleneck first.

## Try it yourself

Draw how your app would handle ten times more traffic. Mark the first thing that would break.
