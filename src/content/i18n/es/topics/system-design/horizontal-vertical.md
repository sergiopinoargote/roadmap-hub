---
title: "Escalado horizontal y vertical"
summary: 'Escalar en vertical hace más grande una máquina. Escalar en horizontal añade más máquinas. La horizontal llega más lejos pero exige servidores sin estado.'
---

## ¿Más grande o más cantidad?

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
caption: "¿Arriba o a lo ancho?"
columns:
  - title: "Vertical (arriba)"
    items:
      - "Simple, sin cambiar código"
      - "El hardware tiene un límite"
      - "Punto único de fallo"
  - title: "Horizontal (a lo ancho)"
    items:
      - "Crecimiento casi ilimitado"
      - "Resiste la caída de una máquina"
      - "Exige diseño sin estado"
```

```figure
type: flow
caption: "Escalar a lo ancho."
items:
  - label: "Usuarios"
    note: "Muchas peticiones."
    icon: user
  - label: "Balanceador de carga"
    note: "Las reparte."
    icon: gear
  - label: "Muchos servidores de app"
    note: "Copias idénticas."
    icon: server
  - label: "Base de datos o caché compartida"
    note: "Una sola verdad."
    icon: database
```

## Errores comunes

- Guardar sesiones en la memoria de un solo servidor.
- Escalar la app y olvidar que la base de datos es el cuello de botella.
- Escalar antes de medir qué es lento.

## Pruébalo tú mismo

Haz sin estado una app pequeña moviendo sus sesiones a Redis y ejecuta dos copias.
