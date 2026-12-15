---
title: "Spiegare i compromessi"
summary: 'Non esiste il progetto perfetto, solo compromessi. I buoni ingegneri nominano ciò che guadagnano e ciò che cedono, e scrivono il motivo.'
---

## Scegli a occhi aperti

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
caption: "Lo stesso problema, due scelte."
columns:
  - title: "Aggiungere una cache"
    items:
      - "Letture più veloci"
      - "Possibili dati vecchi"
      - "Un sistema in più da gestire"
  - title: "Leggere dal database"
    items:
      - "Sempre aggiornato"
      - "Più lento sotto carico"
      - "Più semplice"
```

```figure
type: flow
caption: "Come decidere."
items:
  - label: "Requisiti"
    note: "Prima i numeri."
    icon: file
  - label: "Progetto più semplice"
    note: "Che li soddisfi."
    icon: box
  - label: "Trova il collo di bottiglia"
    note: "Misura."
    icon: warning
  - label: "Registra la scelta"
    note: "Perché e quanto costa."
    icon: check
```

## Errori comuni

- Presentare un'opzione come se non avesse svantaggi.
- Ottimizzare qualcosa che non è il collo di bottiglia.
- Non scrivere il perché, così nessuno può rivederlo dopo.

## Provalo tu stesso

Scegli una decisione tecnica passata e scrivi un registro di decisione di cinque righe con il suo costo.
