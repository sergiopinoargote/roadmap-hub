---
title: "Niveles de aislamiento"
summary: 'El aislamiento define qué puede ver una transacción mientras otras corren al mismo tiempo. Los niveles más fuertes son más seguros y algo más lentos.'
---

## Dos personas, una tabla

Dos transacciones corren a la vez. ¿Puede una ver los cambios a medias de la otra? Los niveles de aislamiento responden eso.

```sql
-- Postgres: choose the level for a transaction
BEGIN ISOLATION LEVEL REPEATABLE READ;
  SELECT balance FROM accounts WHERE id = 1;   -- 500
  -- another session changes it to 300 and commits
  SELECT balance FROM accounts WHERE id = 1;   -- still 500 here
COMMIT;

-- READ COMMITTED (default in Postgres): the second SELECT would show 300
-- SERIALIZABLE: behaves as if transactions ran one after another;
--               be ready to retry on a serialization error
```

```figure
type: layers
caption: "Niveles, de débil a fuerte."
items:
  - label: "Read uncommitted"
    note: "Puede ver datos sin guardar."
    icon: warning
  - label: "Read committed"
    note: "Solo datos guardados. Valor por defecto común."
    icon: check
  - label: "Repeatable read"
    note: "Las mismas filas dan los mismos valores."
    icon: lock
  - label: "Serializable"
    note: "Como si fuera una a la vez."
    icon: gear
```

```figure
type: compare
caption: "¿Débil o fuerte?"
columns:
  - title: "Niveles débiles"
    items:
      - "Más velocidad"
      - "Más anomalías"
      - "Bien para reportes"
  - title: "Niveles fuertes"
    items:
      - "Resultados más seguros"
      - "Puede abortar y requerir reintento"
      - "Úsalo para dinero e inventario"
```

Anomalías típicas: **lectura sucia** (ver datos sin guardar), **lectura no repetible** (un valor cambia dentro de la misma transacción), **fantasma** (aparecen filas nuevas).

## Errores comunes

- Suponer que el nivel por defecto protege de todas las carreras.
- Usar `SERIALIZABLE` sin código para reintentar.
- Leer un valor, calcular en código y luego escribir, lo que esconde una carrera. Hazlo en una sola sentencia SQL.

## Pruébalo tú mismo

Abre dos terminales y reproduce una lectura no repetible en `READ COMMITTED`, luego mira cómo desaparece en `REPEATABLE READ`.
