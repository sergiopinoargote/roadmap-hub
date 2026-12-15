---
title: "Elegir tipos de datos"
summary: 'Cada columna tiene un tipo. Un buen tipo ahorra espacio, rechaza datos malos y mantiene los resultados correctos, sobre todo con dinero y fechas.'
---

## Elige el tipo correcto

```sql
CREATE TABLE products (
  id         BIGINT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,   -- text with a limit
  price      NUMERIC(10,2) NOT NULL,  -- exact decimals: use for money
  stock      INTEGER DEFAULT 0,       -- whole number
  active     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  details    JSON                     -- flexible extra data
);

-- Wrong for money: 0.1 + 0.2 = 0.30000000000000004 with FLOAT
-- Right: NUMERIC(10,2) keeps cents exact
```

```figure
type: layers
caption: "Tipos comunes."
items:
  - label: "INTEGER / BIGINT"
    note: "Números enteros."
    icon: code
  - label: "NUMERIC(p,s)"
    note: "Decimales exactos, para dinero."
    icon: gear
  - label: "TEXT / VARCHAR"
    note: "Palabras."
    icon: file
  - label: "BOOLEAN"
    note: "Verdadero o falso."
    icon: check
  - label: "TIMESTAMP"
    note: "Fecha y hora."
    icon: gear
```

```figure
type: compare
caption: "¿FLOAT o NUMERIC para dinero?"
columns:
  - title: "FLOAT"
    items:
      - "Rápido, pero aproximado"
      - "Sorpresas de redondeo"
      - "Bien para mediciones"
  - title: "NUMERIC"
    items:
      - "Decimales exactos"
      - "Centavos correctos"
      - "Úsalo para precios y saldos"
```

## Errores comunes

- Guardar fechas como texto. Pierdes orden y cálculos de fechas.
- Usar `FLOAT` para dinero.
- Usar `INTEGER` para IDs que pueden pasar de dos mil millones. Usa `BIGINT`.

## Pruébalo tú mismo

Compara `0.1 + 0.2` como `FLOAT` y como `NUMERIC` en tu base de datos.
