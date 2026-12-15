---
title: "Índices"
summary: 'Un índice permite a la base de datos encontrar filas rápido sin leer toda la tabla, como el índice de un libro. Acelera las lecturas y ralentiza un poco las escrituras.'
---

## Encuentra, no recorras

```sql
-- Without an index: the database reads every row (full scan)
SELECT * FROM users WHERE email = 'ana@mail.com';

-- Create an index on the column you search by
CREATE INDEX idx_users_email ON users (email);

-- Now it jumps straight to the row (like a book index)

-- Composite index: order matters (left to right)
CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at);
-- Helps: WHERE customer_id = 5
-- Helps: WHERE customer_id = 5 AND created_at > '2025-01-01'
-- Does NOT help: WHERE created_at > '2025-01-01'  (alone)

-- Unique index = a UNIQUE constraint
CREATE UNIQUE INDEX idx_users_email_u ON users (email);
```

```figure
type: compare
caption: "Sin índice y con índice."
columns:
  - title: "Sin índice"
    items:
      - "Lee todas las filas"
      - "Más lento al crecer la tabla"
      - "Bien en tablas diminutas"
  - title: "Con índice"
    items:
      - "Salta a las filas que coinciden"
      - "Sigue rápido con millones de filas"
      - "Cuesta espacio y tiempo de escritura"
```

```figure
type: layers
caption: "Qué indexar."
items:
  - label: "Columnas en WHERE"
    note: "Por las que buscas."
    icon: code
  - label: "Claves foráneas"
    note: "Usadas en joins."
    icon: database
  - label: "Columnas de ORDER BY"
    note: "Evitan ordenamientos grandes."
    icon: gear
```

## Errores comunes

- Indexar todas las columnas. Cada índice ralentiza `INSERT` y `UPDATE`.
- Orden de columnas equivocado en un índice compuesto.
- Envolver la columna en una función, como `WHERE LOWER(email) = ...`, y que no se use el índice.

## Pruébalo tú mismo

Llena una tabla con 100.000 filas, mide una consulta sin índice, añade uno y mídela otra vez.
