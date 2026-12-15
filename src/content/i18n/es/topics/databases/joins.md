---
title: "Joins"
summary: 'Un JOIN combina filas de dos tablas usando una columna que coincide. INNER conserva solo las coincidencias; LEFT conserva cada fila de la tabla izquierda.'
---

## Junta las tablas

```sql
-- customers: Ana(1), Luis(2), Eva(3)    orders: (10,cust 1), (11,cust 1), (12,cust 2)

-- INNER JOIN: only customers that have orders
SELECT c.name, o.id
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12

-- LEFT JOIN: all customers, even without orders
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12, Eva NULL

-- Find customers with no orders
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- Eva
```

```figure
type: compare
caption: "¿INNER o LEFT?"
columns:
  - title: "INNER JOIN"
    items:
      - "Solo filas con coincidencia"
      - "Los clientes sin pedidos desaparecen"
      - "El más común"
  - title: "LEFT JOIN"
    items:
      - "Todas las filas de la tabla izquierda"
      - "El lado que falta queda en NULL"
      - "Bueno para encontrar vacíos"
```

```figure
type: flow
caption: "Cómo funciona un join."
items:
  - label: "Tabla izquierda"
    note: "customers."
    icon: database
  - label: "Condición ON"
    note: "customer_id = id."
    icon: gear
  - label: "Resultado"
    note: "Filas emparejadas lado a lado."
    icon: check
```

Existen `RIGHT` y `FULL`, pero casi siempre puedes reescribirlos con `LEFT`. Usa la misma condición sobre columnas con índice para mantener los joins rápidos.

## Errores comunes

- Olvidar la condición `ON`, que crea un enorme producto cruzado.
- Filtrar la tabla derecha en `WHERE` tras un `LEFT JOIN`, lo que lo convierte en `INNER JOIN`. Ponlo en `ON`.
- Unir por columnas sin índice.

## Pruébalo tú mismo

Con clientes y pedidos, lista los clientes sin pedidos y luego cuenta los pedidos por cliente.
