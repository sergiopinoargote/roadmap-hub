---
title: "Claves y restricciones"
summary: 'Las claves identifican filas y enlazan tablas. Las restricciones son reglas que la base de datos hace cumplir para que no entren datos malos.'
---

## Deja que la base de datos cuide tus datos

```sql
CREATE TABLE courses (
  id    INTEGER PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  grade      INTEGER CHECK (grade BETWEEN 0 AND 10),
  PRIMARY KEY (student_id, course_id)      -- one enrollment per pair
);

-- The database now refuses:
INSERT INTO enrollments VALUES (999, 1, 8);   -- no such student: FK error
INSERT INTO enrollments VALUES (1, 1, 15);    -- grade out of range: CHECK error
```

```figure
type: layers
caption: "Restricciones principales."
items:
  - label: "PRIMARY KEY"
    note: "Id único de una fila."
    icon: lock
  - label: "FOREIGN KEY"
    note: "Debe coincidir con una fila de otra tabla."
    icon: database
  - label: "UNIQUE"
    note: "Sin duplicados."
    icon: check
  - label: "NOT NULL"
    note: "Se exige un valor."
    icon: warning
  - label: "CHECK"
    note: "Una regla propia."
    icon: gear
```

```figure
type: compare
caption: "¿Validar en el código o en la base de datos?"
columns:
  - title: "Solo en el código"
    items:
      - "Otra app puede saltárselo"
      - "Los errores dejan pasar datos malos"
      - "Difícil de encontrar después"
  - title: "También restricciones"
    items:
      - "Siempre se cumplen"
      - "Última línea de defensa"
      - "Esquema que se documenta solo"
```

## Errores comunes

- No poner claves foráneas "por velocidad" y luego hallar filas huérfanas.
- Usar un email como clave primaria. Puede cambiar; usa un id aparte.
- Olvidar el comportamiento de `ON DELETE` y recibir errores o cascadas accidentales.

## Pruébalo tú mismo

Añade `UNIQUE` al email y un `CHECK` a la edad, luego intenta insertar filas malas y lee los errores.
