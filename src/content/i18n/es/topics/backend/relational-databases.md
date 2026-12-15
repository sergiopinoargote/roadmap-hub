---
title: "Bases de datos relacionales"
summary: 'Una base de datos relacional guarda datos en tablas unidas por claves. Aplica reglas, así tus datos se mantienen correctos.'
---

## Tablas que se relacionan

Cada **tabla** guarda un tipo de cosa. Cada fila tiene una **clave primaria**. Una **clave foránea** apunta de una tabla a otra, así evitas copiar datos.

```sql
-- Two related tables
CREATE TABLE users (
  id    SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name  TEXT NOT NULL
);

CREATE TABLE orders (
  id      SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  total   INTEGER NOT NULL CHECK (total >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX orders_user_id_idx ON orders (user_id);
```

```figure
type: layers
caption: "Reglas que aplica la base de datos."
items:
  - label: "Clave primaria"
    note: "Cada fila es única."
    icon: lock
  - label: "Clave foránea"
    note: "Los enlaces deben ser reales."
    icon: gear
  - label: "NOT NULL, CHECK"
    note: "Se rechazan valores incorrectos."
    icon: warning
  - label: "Transacciones"
    note: "Todo o nada."
    icon: check
```

```figure
type: compare
caption: "Cuándo elegirla."
columns:
  - title: "Relacional (PostgreSQL, MySQL)"
    items:
      - "Datos estructurados con relaciones"
      - "Consistencia fuerte"
      - "Consultas potentes con SQL"
  - title: "Otros tipos"
    items:
      - "Datos flexibles o enormes y simples"
      - "Formas especiales como grafos"
      - "Mira la lección de NoSQL"
```

## Errores comunes

- Sin índice en claves foráneas por las que filtras o unes.
- Guardar listas en una columna de texto en vez de una tabla relacionada.
- Omitir restricciones y depender solo del código de la app.

## Pruébalo tú mismo

Dibuja las tablas de una biblioteca: libros, autores, socios y préstamos. Marca claves primarias y foráneas.
