---
title: "Monolite o microservizi"
summary: 'Un monolite è una sola app distribuibile. I microservizi sono molte piccole app. La maggior parte dei progetti dovrebbe partire da un monolite ben organizzato e dividere solo con un bisogno reale.'
---

## Prima semplice, poi dividi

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
caption: "Quale scegliere?"
columns:
  - title: "Monolite"
    items:
      - "Semplice da costruire, testare e rilasciare"
      - "Transazioni facili"
      - "Tutto scala insieme"
  - title: "Microservizi"
    items:
      - "I team rilasciano in modo indipendente"
      - "Scala ogni parte"
      - "Complessità di rete, dati e operatività"
```

```figure
type: flow
caption: "Un percorso sano."
items:
  - label: "Monolite modulare"
    note: "Confini chiari tra moduli."
    icon: box
  - label: "Trova un problema reale"
    note: "Scala o conflitti tra team."
    icon: warning
  - label: "Estrai un servizio"
    note: "Dietro un'API stabile."
    icon: server
  - label: "Ripeti se serve"
    note: "Solo quando conviene."
    icon: check
```

## Errori comuni

- Partire con i microservizi per una piccola app e annegare nella complessità.
- Microservizi che condividono un database: un monolite con passaggi in più.
- Un monolite aggrovigliato senza confini tra moduli.

## Provalo tu stesso

Prendi una piccola app e dividila in moduli con una funzione pubblica ciascuno, senza spostare alcuna tabella.
