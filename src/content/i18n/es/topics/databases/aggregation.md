---
title: "Agrupación y agregación"
summary: 'La agregación convierte muchas filas en un número: contar, sumar, promediar. GROUP BY crea un resultado por grupo.'
---

## Resúmenes

```sql
SELECT COUNT(*)            AS orders,
       SUM(total)          AS revenue,
       AVG(total)          AS average,
       MIN(total)          AS smallest,
       MAX(total)          AS largest
FROM orders;

-- One result row per group
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
GROUP BY customer_id
ORDER BY spent DESC;

-- WHERE filters rows BEFORE grouping, HAVING filters groups AFTER
SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE created_at >= '2025-01-01'
GROUP BY customer_id
HAVING SUM(total) > 500;
```

```figure
type: flow
caption: "Orden del trabajo."
items:
  - label: "FROM + WHERE"
    note: "Elige las filas."
    icon: database
  - label: "GROUP BY"
    note: "Crea grupos."
    icon: box
  - label: "Agregar"
    note: "COUNT, SUM, AVG."
    icon: gear
  - label: "HAVING"
    note: "Filtra grupos."
    icon: check
```

```figure
type: compare
caption: "¿WHERE o HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filtra filas sueltas"
      - "Corre antes de agrupar"
      - "No puede usar SUM o COUNT"
  - title: "HAVING"
    items:
      - "Filtra grupos"
      - "Corre después de agrupar"
      - "Puede usar SUM o COUNT"
```

## Errores comunes

- Seleccionar una columna que no está en `GROUP BY` ni agregada.
- Usar `HAVING` para una condición que `WHERE` puede hacer. `WHERE` es más rápido.
- `COUNT(columna)` ignora los NULL, `COUNT(*)` no.

## Pruébalo tú mismo

Encuentra las ventas totales por mes y deja solo los meses por encima del límite que elijas.
