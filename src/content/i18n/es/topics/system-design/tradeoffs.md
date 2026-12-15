---
title: "Explicar los compromisos"
summary: 'No existe el diseño perfecto, solo compromisos. Los buenos ingenieros nombran lo que ganan y lo que ceden, y dejan por escrito el motivo.'
---

## Elige con los ojos abiertos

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
caption: "El mismo problema, dos decisiones."
columns:
  - title: "Añadir una caché"
    items:
      - "Lecturas más rápidas"
      - "Posibles datos viejos"
      - "Un sistema extra que operar"
  - title: "Leer de la base de datos"
    items:
      - "Siempre al día"
      - "Más lento con carga"
      - "Más simple"
```

```figure
type: flow
caption: "Cómo decidir."
items:
  - label: "Requisitos"
    note: "Primero los números."
    icon: file
  - label: "Diseño más simple"
    note: "Que los cumpla."
    icon: box
  - label: "Encuentra el cuello de botella"
    note: "Mide."
    icon: warning
  - label: "Registra la decisión"
    note: "Por qué y qué cuesta."
    icon: check
```

## Errores comunes

- Presentar una opción como si no tuviera inconvenientes.
- Optimizar algo que no es el cuello de botella.
- No escribir el porqué, y nadie puede revisarlo después.

## Pruébalo tú mismo

Elige una decisión técnica pasada y escribe un registro de decisión de cinco líneas con su costo.
