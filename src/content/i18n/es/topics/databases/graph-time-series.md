---
title: "Bases de datos de grafos y series temporales"
summary: 'Las bases de datos de grafos están hechas para relaciones (amigos, rutas). Las de series temporales, para valores en el tiempo (métricas, sensores).'
---

## Dos herramientas especialistas

```sql
// GRAPH (Neo4j / Cypher): who do my friends know?
MATCH (me:User {name: 'Ana'})-[:FRIEND]->(f)-[:FRIEND]->(fof)
WHERE NOT (me)-[:FRIEND]->(fof) AND fof <> me
RETURN fof.name, count(f) AS mutual
ORDER BY mutual DESC LIMIT 5;

-- TIME SERIES (TimescaleDB / SQL): average CPU per 5 minutes
SELECT time_bucket('5 minutes', ts) AS bucket, avg(cpu)
FROM metrics
WHERE host = 'web-1' AND ts > now() - interval '1 day'
GROUP BY bucket ORDER BY bucket;
```

```figure
type: compare
caption: "¿Cuál usar?"
columns:
  - title: "Grafo"
    items:
      - "Nodos y conexiones"
      - "Sigue enlaces rápido"
      - "Redes sociales, recomendaciones, fraude"
  - title: "Series temporales"
    items:
      - "Valor más marca de tiempo"
      - "Escrituras y rangos de tiempo rápidos"
      - "Métricas, IoT, finanzas"
```

```figure
type: flow
caption: "Pregunta de grafo."
items:
  - label: "Ana"
    note: "Nodo inicial."
    icon: user
  - label: "Amigos"
    note: "Un salto."
    icon: user
  - label: "Amigos de amigos"
    note: "Dos saltos."
    icon: user
  - label: "Sugerir"
    note: "Aún no son amigos."
    icon: check
```

Muchas herramientas de series temporales **reducen la resolución** de datos viejos: detalle por segundo durante una semana, por hora durante un año. Ahorra espacio.

## Errores comunes

- Añadir una base de datos nueva cuando una normal con índice bastaría.
- Guardar métricas en una tabla normal hasta que se vuelve enorme.
- Conservar para siempre todos los datos crudos de series temporales.

## Pruébalo tú mismo

Dibuja en papel una red de amigos con nodos y líneas, y luego escribe la pregunta "amigos de amigos" con palabras.
