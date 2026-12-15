---
title: "Planes de consulta"
summary: 'Un plan de consulta muestra cómo la base de datos ejecutará tu SQL. EXPLAIN te deja verlo, para arreglar consultas lentas con evidencia y no con suposiciones.'
---

## Mira dentro de la consulta

```sql
EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 10;

-- Reading it (Postgres):
-- Seq Scan on orders  (cost=0.00..18334.00 rows=5 ...)   <- reads the whole table: slow
--   Filter: (customer_id = 42)
-- Execution Time: 85.2 ms

CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at DESC);

-- Index Scan using idx_orders_cust_date on orders (cost=0.42..8.5 rows=5 ...)
-- Execution Time: 0.09 ms     <- the plan changed, the query is fast
```

```figure
type: flow
caption: "Rutina para consultas lentas."
items:
  - label: "Encuentra la lenta"
    note: "En logs o monitoreo."
    icon: warning
  - label: "EXPLAIN ANALYZE"
    note: "Mira el plan."
    icon: terminal
  - label: "Arregla"
    note: "Índice o reescritura."
    icon: gear
  - label: "Mide otra vez"
    note: "Confirma la mejora."
    icon: check
```

```figure
type: compare
caption: "Dos formas de leer datos."
columns:
  - title: "Seq Scan"
    items:
      - "Lee toda la tabla"
      - "Bien en tablas pequeñas"
      - "Señal de alerta en las grandes"
  - title: "Index Scan"
    items:
      - "Salta a las filas"
      - "Rápido para pocas filas"
      - "Necesita un índice útil"
```

Fíjate en: tipo de escaneo, filas estimadas frente a reales, pasos de ordenamiento y tiempo total.

## Errores comunes

- Optimizar sin `EXPLAIN`. Mide primero.
- Probar en una tabla diminuta. Los planes cambian con el tamaño de los datos.
- Añadir índices que el planificador nunca usa. Mantén las estadísticas al día con `ANALYZE`.

## Pruébalo tú mismo

Ejecuta `EXPLAIN ANALYZE` en una consulta, añade un índice y compara el plan y el tiempo.
