---
title: "Bases de datos relacionales"
summary: 'Una base de datos relacional guarda datos en tablas que se enlazan con claves. Cada dato vive en un solo lugar.'
---

## Tablas que apuntan unas a otras

No repitas el nombre del cliente en cada pedido. Guárdalo una vez en `customers` y apunta a él desde `orders`. PostgreSQL, MySQL, SQLite y SQL Server funcionan así.

```sql
-- Two related tables instead of one giant table
CREATE TABLE customers (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       NUMERIC(10,2) NOT NULL
);

-- One customer, many orders. The link is customer_id.
SELECT c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id;
```

```figure
type: flow
caption: "Cómo se relacionan las tablas."
items:
  - label: "customers"
    note: "Una fila por cliente."
    icon: user
  - label: "orders.customer_id"
    note: "Apunta a un cliente."
    icon: database
  - label: "JOIN"
    note: "Las junta."
    icon: gear
```

```figure
type: compare
caption: "¿Una tabla grande o tablas relacionadas?"
columns:
  - title: "Una tabla grande"
    items:
      - "Datos repetidos"
      - "Cambiar un nombre en muchos sitios"
      - "Fácil que quede inconsistente"
  - title: "Tablas relacionadas"
    items:
      - "Cada dato guardado una vez"
      - "Cambio en un solo lugar"
      - "Los datos se mantienen consistentes"
```

Las relaciones son **uno a muchos** (cliente a pedidos), **muchos a muchos** (estudiantes y cursos, mediante una tabla intermedia) y **uno a uno** (rara).

## Errores comunes

- Guardar listas en una sola columna, como `"1,2,3"`.
- Omitir claves foráneas, y que aparezcan filas huérfanas.
- Elegir NoSQL por costumbre cuando tus datos son claramente relacionales.

## Pruébalo tú mismo

Diseña las tablas de una escuela: estudiantes, cursos e inscripciones. ¿Qué relación necesita una tabla intermedia?
