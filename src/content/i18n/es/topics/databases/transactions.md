---
title: "Transacciones y ACID"
summary: 'Una transacción agrupa varios pasos en una unidad: ocurren todos o ninguno. Así tus datos siguen correctos cuando algo falla.'
---

## Todo o nada

Imagina una transferencia bancaria. Si el dinero sale de la cuenta 1 pero el servidor cae antes de llegar a la cuenta 2, el dinero desaparece. Una transacción lo evita.

```sql
-- Move 100 from account 1 to account 2: both steps or none
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;          -- make it permanent

-- If something fails in the middle:
ROLLBACK;        -- undo everything since BEGIN
```

```figure
type: layers
caption: "ACID: las cuatro promesas."
items:
  - label: "Atomicidad"
    note: "Todos los pasos o ninguno."
    icon: check
  - label: "Consistencia"
    note: "Las reglas siguen válidas."
    icon: lock
  - label: "Aislamiento"
    note: "El trabajo en paralelo no se mezcla."
    icon: gear
  - label: "Durabilidad"
    note: "Lo confirmado sobrevive a una caída."
    icon: database
```

```figure
type: flow
caption: "Vida de una transacción."
items:
  - label: "BEGIN"
    note: "Empieza."
    icon: terminal
  - label: "Pasos"
    note: "Varios cambios."
    icon: code
  - label: "COMMIT"
    note: "Guarda todo."
    icon: check
  - label: "ROLLBACK"
    note: "O deshace todo."
    icon: warning
```

## Errores comunes

- Hacer cambios relacionados sin una transacción.
- Mantener una transacción abierta mucho tiempo, lo que retiene bloqueos.
- Llamar a una API externa lenta dentro de una transacción.

## Pruébalo tú mismo

Haz la transferencia de arriba y repítela, pero con `ROLLBACK` tras el primer `UPDATE`. Revisa los saldos.
