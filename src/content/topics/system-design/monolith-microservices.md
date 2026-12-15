---
title: 'Monolith or microservices'
summary: 'A monolith is one deployable app. Microservices are many small ones. Most projects should start with a well-organized monolith and split only when there is a real need.'
resources:
  - type: article
    title: 'Microservices'
    url: https://martinfowler.com/articles/microservices.html
  - type: article
    title: 'Monolith first'
    url: https://martinfowler.com/bliki/MonolithFirst.html
---

## Simple first, split later

```text
Monolith: one app, one deploy, one database
Microservices: many small apps, each with its own deploy and data, talking over the network

Monolith                              Microservices
[ UI | Orders | Payments | Users ]    [Orders] [Payments] [Users] [Notifications]
        one database                   own DB    own DB    own DB    own DB

Start with a MODULAR monolith:
src/
  orders/    (public API: createOrder())
  payments/  (public API: charge())
  users/
Modules call each other only through their public API, never reach into each other's tables.

Move a module out into a service only when you have a REAL reason
- Parts need to scale very differently
- Separate teams need independent releases
- One part needs a different technology or stronger isolation

What microservices add: network failures, retries, timeouts, distributed tracing,
data consistency across services, versioned APIs, many pipelines, higher cost.
```

```figure
type: compare
caption: "Which one?"
columns:
  - title: "Monolith"
    items:
      - "Simple to build, test and deploy"
      - "Easy transactions"
      - "Everything scales together"
  - title: "Microservices"
    items:
      - "Teams deploy independently"
      - "Scale each part"
      - "Network, data and ops complexity"
```

```figure
type: flow
caption: "A healthy path."
items:
  - label: "Modular monolith"
    note: "Clear module borders."
    icon: box
  - label: "Find a real pain"
    note: "Scale or team conflicts."
    icon: warning
  - label: "Extract one service"
    note: "Behind a stable API."
    icon: server
  - label: "Repeat if needed"
    note: "Only when it pays."
    icon: check
```

## Common mistakes

- Starting with microservices for a tiny app and drowning in complexity.
- Microservices that share one database, which is a monolith with extra steps.
- A big ball of mud monolith with no module borders.

## Try it yourself

Take a small app and split it into modules with a public function each, without moving any data tables.
