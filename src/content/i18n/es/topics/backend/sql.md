---
title: "SQL"
summary: 'SQL es el lenguaje para hacer preguntas a una base de datos relacional. Describes lo que quieres y la base de datos encuentra la mejor forma de obtenerlo.'
---

## Pregunta a la base de datos

Una consulta se lee como una frase: selecciona estas columnas, de esta tabla, donde esto sea cierto, agrupado y ordenado así.

```sql
SELECT u.name, COUNT(o.id) AS orders, SUM(o.total) AS spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.created_at >= '2026-01-01'
GROUP BY u.id, u.name
HAVING SUM(o.total) > 100
ORDER BY spent DESC
LIMIT 10;
```

```figure
type: flow
caption: "Orden de pensamiento."
items:
  - label: "FROM / JOIN"
    note: "Qué tablas."
    icon: database
  - label: "WHERE"
    note: "Qué filas."
    icon: gear
  - label: "GROUP BY"
    note: "Crear grupos."
    icon: box
  - label: "SELECT, ORDER BY"
    note: "Qué mostrar."
    icon: check
```

```figure
type: compare
caption: "¿WHERE o HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filtra filas"
      - "Se ejecuta antes de agrupar"
      - "Úsalo para condiciones simples"
  - title: "HAVING"
    items:
      - "Filtra grupos"
      - "Se ejecuta después de agrupar"
      - "Úsalo con COUNT, SUM, AVG"
```

## Errores comunes

- Construir consultas pegando texto del usuario en la cadena. Usa parámetros.
- `SELECT *` en tablas grandes. Pide solo las columnas que necesitas.
- Olvidar `WHERE` en `UPDATE` o `DELETE` y cambiar todas las filas.

## Pruébalo tú mismo

Escribe una consulta para los 5 clientes con más pedidos este año, mostrando nombre y cantidad.
