---
title: "Monolito o microservicios"
summary: 'Un monolito es una sola app desplegable. Los microservicios son muchas pequeñas. La mayoría de los proyectos debería empezar con un monolito bien organizado y dividir solo ante una necesidad real.'
---

## Simple primero, divide después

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
caption: "¿Cuál elegir?"
columns:
  - title: "Monolito"
    items:
      - "Simple de construir, probar y desplegar"
      - "Transacciones fáciles"
      - "Todo escala junto"
  - title: "Microservicios"
    items:
      - "Los equipos despliegan por separado"
      - "Escala cada parte"
      - "Complejidad de red, datos y operación"
```

```figure
type: flow
caption: "Un camino sano."
items:
  - label: "Monolito modular"
    note: "Bordes claros entre módulos."
    icon: box
  - label: "Encuentra un dolor real"
    note: "Escala o choques de equipos."
    icon: warning
  - label: "Extrae un servicio"
    note: "Tras una API estable."
    icon: server
  - label: "Repite si hace falta"
    note: "Solo cuando compense."
    icon: check
```

## Errores comunes

- Empezar con microservicios en una app pequeña y ahogarse en complejidad.
- Microservicios que comparten una base de datos: un monolito con pasos extra.
- Un monolito enredado sin bordes entre módulos.

## Pruébalo tú mismo

Toma una app pequeña y divídela en módulos con una función pública cada uno, sin mover ninguna tabla de datos.
