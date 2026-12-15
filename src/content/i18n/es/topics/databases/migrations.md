---
title: "Migraciones de esquema"
summary: 'Una migración es un script versionado que cambia la estructura de tu base de datos. Guardadas en Git y ejecutadas en orden, mantienen igual cada entorno.'
---

## Control de versiones para el esquema

```sql
-- migrations/001_create_users.sql
CREATE TABLE users (
  id    BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

-- migrations/002_add_name.sql
ALTER TABLE users ADD COLUMN name TEXT;

-- Safe way to add a required column to a big table (3 steps, 3 deploys):
-- 1) add the column as NULL-able
ALTER TABLE users ADD COLUMN country TEXT;
-- 2) fill old rows in small batches
UPDATE users SET country = 'ES' WHERE country IS NULL AND id BETWEEN 1 AND 10000;
-- 3) then make it required
ALTER TABLE users ALTER COLUMN country SET NOT NULL;
```

```figure
type: flow
caption: "Cómo corren las migraciones."
items:
  - label: "Escribe el script"
    note: "001, 002, 003."
    icon: file
  - label: "Commit en Git"
    note: "Se revisa como código."
    icon: code
  - label: "Corre en orden"
    note: "La herramienta registra cuáles corrieron."
    icon: gear
  - label: "Mismo esquema en todos lados"
    note: "Dev, test, prod."
    icon: check
```

```figure
type: layers
caption: "Herramientas comunes."
items:
  - label: "Prisma, Drizzle"
    note: "JavaScript y TypeScript."
    icon: code
  - label: "Alembic, Django"
    note: "Python."
    icon: code
  - label: "Flyway, Liquibase"
    note: "Java y genéricas."
    icon: gear
```

## Errores comunes

- Editar una migración que ya corrió en producción. Añade una nueva.
- Bloquear una tabla enorme con un cambio pesado en hora pico.
- Cambiar la base de datos a mano, y que los entornos se desalineen.

## Pruébalo tú mismo

Crea dos migraciones para un blog: `posts` y luego una columna `published_at`. Ejecútalas desde una base de datos vacía.
