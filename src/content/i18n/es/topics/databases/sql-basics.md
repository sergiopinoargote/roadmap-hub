---
title: "Fundamentos de SQL"
summary: 'SQL es el lenguaje para hablar con una base de datos relacional. Cuatro verbos cubren casi todo: SELECT, INSERT, UPDATE y DELETE.'
---

## Hazle preguntas a la base de datos

Una tabla es como una hoja de cálculo: las columnas son campos y las filas son registros. SQL dice qué quieres, y la base de datos decide cómo obtenerlo.

```sql
-- Create a table
CREATE TABLE users (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE,
  age   INTEGER
);

-- Insert
INSERT INTO users (name, email, age) VALUES ('Ana', 'ana@mail.com', 28);

-- Read
SELECT name, age FROM users WHERE age >= 18 ORDER BY age DESC LIMIT 10;

-- Update (always with WHERE!)
UPDATE users SET age = 29 WHERE email = 'ana@mail.com';

-- Delete (always with WHERE!)
DELETE FROM users WHERE id = 3;
```

```figure
type: layers
caption: "Los cuatro comandos principales (CRUD)."
items:
  - label: "INSERT"
    note: "Crea una fila."
    icon: file
  - label: "SELECT"
    note: "Lee filas."
    icon: browser
  - label: "UPDATE"
    note: "Cambia filas."
    icon: gear
  - label: "DELETE"
    note: "Borra filas."
    icon: warning
```

```figure
type: flow
caption: "Orden de un SELECT en tu cabeza."
items:
  - label: "FROM"
    note: "Qué tabla."
    icon: database
  - label: "WHERE"
    note: "Deja las filas que coinciden."
    icon: check
  - label: "SELECT"
    note: "Elige columnas."
    icon: code
  - label: "ORDER BY / LIMIT"
    note: "Ordena y corta."
    icon: gear
```

## Errores comunes

- `UPDATE` o `DELETE` sin `WHERE` cambia todas las filas.
- Usar `SELECT *` en código de producción en vez de nombrar columnas.
- Armar SQL uniendo strings con datos del usuario. Usa parámetros para evitar inyección.

## Pruébalo tú mismo

Crea una tabla `products`, inserta cinco filas y escribe una consulta para las tres más caras.
