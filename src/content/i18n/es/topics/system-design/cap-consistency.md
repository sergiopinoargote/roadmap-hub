---
title: "CAP y consistencia"
summary: 'El teorema CAP dice que cuando la red se divide, un sistema debe elegir entre ser consistente y estar disponible.'
---

## ¿Correcto o siempre respondiendo?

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
caption: "Durante una partición."
columns:
  - title: "CP: consistente"
    items:
      - "Puede rechazar peticiones"
      - "Nunca muestra datos erróneos"
      - "Dinero, stock, bloqueos"
  - title: "AP: disponible"
    items:
      - "Siempre responde"
      - "Puede mostrar datos viejos"
      - "Feeds, likes, carritos"
```

```figure
type: layers
caption: "Niveles de consistencia."
items:
  - label: "Fuerte"
    note: "Siempre la última escritura."
    icon: lock
  - label: "Leer tus escrituras"
    note: "Ves tus propios cambios."
    icon: user
  - label: "Eventual"
    note: "Converge con el tiempo."
    icon: cloud
```

## Errores comunes

- Creer que puedes elegir las tres: C, A y P.
- Usar consistencia fuerte en todo, incluso en los likes.
- Usar consistencia eventual para dinero.

## Pruébalo tú mismo

Para cinco funciones de una tienda (carrito, pago, reseñas, stock, búsqueda), elige CP o AP y explica por qué.
