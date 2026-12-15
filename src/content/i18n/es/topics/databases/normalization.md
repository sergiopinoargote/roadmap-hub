---
title: "Normalización"
summary: 'La normalización organiza las tablas para que cada dato se guarde una vez. Evita datos repetidos y errores al actualizar.'
---

## Un dato, un lugar

```sql
-- BEFORE: one table repeats data and mixes topics
-- orders(id, customer_name, customer_city, product1, product2, product3)

-- 1NF: one value per cell, no repeating columns
-- 2NF: every column depends on the whole key
-- 3NF: columns depend only on the key, not on other columns

-- AFTER: each fact in one place
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT, price NUMERIC(10,2));
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
CREATE TABLE order_items (
  order_id   INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity   INTEGER NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

```figure
type: layers
caption: "Las tres primeras formas."
items:
  - label: "1NF"
    note: "Un valor por celda, sin listas."
    icon: file
  - label: "2NF"
    note: "Las columnas dependen de toda la clave."
    icon: lock
  - label: "3NF"
    note: "Las columnas dependen solo de la clave."
    icon: check
```

```figure
type: compare
caption: "¿Normalizado o desnormalizado?"
columns:
  - title: "Normalizado"
    items:
      - "Sin datos repetidos"
      - "Actualizaciones seguras"
      - "Más joins"
  - title: "Desnormalizado"
    items:
      - "Menos joins, lecturas más rápidas"
      - "Duplicados que mantener sincronizados"
      - "Úsalo a propósito, p. ej. reportes"
```

Empieza normalizado. Desnormaliza solo cuando midas un problema real de velocidad de lectura.

## Errores comunes

- Columnas como `phone1`, `phone2`, `phone3`. Usa otra tabla.
- Guardar un total calculado que se desactualiza.
- Normalizar de más en docenas de tablas diminutas que nadie entiende.

## Pruébalo tú mismo

Toma una hoja de pedidos con datos del cliente en cada fila y divídela en tablas normalizadas.
