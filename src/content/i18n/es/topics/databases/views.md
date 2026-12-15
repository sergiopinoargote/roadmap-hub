---
title: "Vistas y lógica almacenada"
summary: 'Una vista es una consulta guardada que se comporta como una tabla. Simplifica consultas complejas y puede ocultar columnas que no quieres compartir.'
---

## Un nombre para una consulta

```sql
-- A view is a saved query
CREATE VIEW active_customers AS
SELECT id, name, email
FROM customers
WHERE active = TRUE;

SELECT * FROM active_customers WHERE name LIKE 'A%';   -- use it like a table

-- Hide sensitive columns: give an app access to the view, not the table
GRANT SELECT ON active_customers TO reporting_user;

-- Materialized view: stores the result, refresh when needed (Postgres)
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT date_trunc('month', created_at) AS month, SUM(total) AS revenue
FROM orders GROUP BY 1;

REFRESH MATERIALIZED VIEW monthly_sales;
```

```figure
type: compare
caption: "¿Vista o vista materializada?"
columns:
  - title: "Vista"
    items:
      - "Ejecuta la consulta cada vez"
      - "Siempre actualizada"
      - "Mismo costo que la consulta"
  - title: "Vista materializada"
    items:
      - "Guarda el resultado"
      - "Rápida de leer"
      - "Hay que refrescarla"
```

```figure
type: layers
caption: "Por qué usar vistas."
items:
  - label: "Simplicidad"
    note: "Oculta joins largos."
    icon: code
  - label: "Seguridad"
    note: "Expón solo algunas columnas."
    icon: lock
  - label: "Estabilidad"
    note: "Mantén la interfaz cuando cambian las tablas."
    icon: gear
```

## Errores comunes

- Apilar vistas sobre vistas hasta que nadie entiende la consulta real.
- Esperar que una vista normal sea más rápida. No lo es.
- Olvidar refrescar una vista materializada.

## Pruébalo tú mismo

Crea una vista que una pedidos con clientes y consúltala con un filtro `WHERE`.
