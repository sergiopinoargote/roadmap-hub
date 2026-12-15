---
title: "Concurrencia y bloqueos"
summary: 'Los bloqueos evitan que dos transacciones cambien los mismos datos a la vez. El bloqueo pesimista espera; el optimista comprueba al final.'
---

## Evita pisarse

```sql
-- Pessimistic: lock the row while you work on it
BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;   -- others wait here
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;                                               -- lock released

-- Optimistic: no lock, check a version when saving
UPDATE products
SET stock = 4, version = version + 1
WHERE id = 7 AND version = 12;     -- 0 rows updated => someone else changed it, retry

-- Skip locked rows (job queues)
SELECT id FROM jobs WHERE status = 'new'
ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;
```

```figure
type: compare
caption: "¿Pesimista u optimista?"
columns:
  - title: "Pesimista (FOR UPDATE)"
    items:
      - "Bloquea primero, trabaja después"
      - "Los demás esperan"
      - "Bueno si los conflictos son comunes"
  - title: "Optimista (columna de versión)"
    items:
      - "Sin bloqueo, comprueba al guardar"
      - "Reintenta ante conflicto"
      - "Bueno si los conflictos son raros"
```

```figure
type: flow
caption: "Un deadlock."
items:
  - label: "A bloquea la fila 1"
    note: "Luego quiere la 2."
    icon: lock
  - label: "B bloquea la fila 2"
    note: "Luego quiere la 1."
    icon: lock
  - label: "Ambos esperan"
    note: "Nadie avanza."
    icon: warning
  - label: "La BD aborta uno"
    note: "Tú reintentas."
    icon: gear
```

Evita los deadlocks bloqueando siempre las filas en el mismo orden y manteniendo las transacciones cortas.

## Errores comunes

- Leer un valor y actualizarlo después sin bloqueo ni comprobación de versión.
- Transacciones largas que retienen bloqueos mientras el usuario piensa.
- No manejar el error de deadlock con un reintento.

## Pruébalo tú mismo

En dos terminales, ejecuta `SELECT ... FOR UPDATE` sobre la misma fila y mira cómo espera la segunda.
