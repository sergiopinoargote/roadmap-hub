---
title: "Migraciones de esquema"
summary: 'Una migración es un script versionado que cambia la estructura de la base de datos. Mantiene cada entorno con la misma forma que el código.'
---

## Control de versiones para tu base de datos

Nunca cambies una base de datos de producción a mano. Escribe cada cambio como un archivo de **migración** numerado, súbelo al repositorio y ejecútalo automáticamente en cada entorno.

```sql
-- migrations/003_add_phone_to_users.sql  (up)
ALTER TABLE users ADD COLUMN phone TEXT;

-- migrations/003_add_phone_to_users.down.sql  (undo)
ALTER TABLE users DROP COLUMN phone;

-- Safe way to rename a column (several releases):
-- 1) add the new column and write to both
-- 2) copy old data into the new column
-- 3) read from the new column
-- 4) drop the old column later
```

```figure
type: flow
caption: "Cómo se ejecutan las migraciones."
items:
  - label: "Escribe una migración"
    note: "Pequeña y numerada."
    icon: file
  - label: "Ejecútala en dev"
    note: "Pruébala primero."
    icon: terminal
  - label: "Ejecútala en producción"
    note: "Mismo archivo, mismo orden."
    icon: database
  - label: "Registrada"
    note: "La base de datos recuerda cuáles corrieron."
    icon: check
```

```figure
type: compare
caption: "¿Cambio seguro o arriesgado?"
columns:
  - title: "Seguro"
    items:
      - "Añadir una columna nullable"
      - "Añadir una tabla"
      - "Añadir un índice de forma concurrente"
  - title: "Arriesgado"
    items:
      - "Renombrar o borrar una columna"
      - "Cambiar el tipo de una columna"
      - "Bloquear una tabla enorme"
```

## Errores comunes

- Editar una migración que ya se ejecutó. Añade una nueva.
- Borrar una columna mientras el código viejo aún la lee.
- No probar la migración con datos de tamaño real.

## Pruébalo tú mismo

Escribe una migración que añada un booleano `archived` a `posts` con valor por defecto false, y la que la deshaga.
