---
title: "Elegir una base de datos"
summary: 'Ninguna base de datos es la mejor para todo. Elige según la forma de tus datos, tus consultas y las garantías que necesitas. Si dudas, empieza con una relacional.'
---

## Elige la herramienta para el trabajo

```sql
Pick the database by the shape of the data and the questions you ask

Relational (PostgreSQL, MySQL)   tables, joins, transactions (ACID)
   Use for: orders, payments, users, anything with relations and rules
Document (MongoDB)               JSON-like documents, flexible schema
   Use for: catalogs, content, data read as one whole object
Key-value (Redis, DynamoDB)      get/set by key, very fast
   Use for: sessions, caches, counters, leaderboards
Wide-column (Cassandra)          huge write volume, spread across many nodes
   Use for: time series, logs, IoT events
Graph (Neo4j)                    nodes and relationships
   Use for: social networks, recommendations, fraud rings
Search (Elasticsearch)           full-text search and filters
Object storage (S3)              big files: images, video, backups

-- Relational example: money must never be half-moved
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 1;
UPDATE accounts SET balance = balance + 50 WHERE id = 2;
COMMIT;                -- both happen, or neither

Default advice: start with PostgreSQL. Add others only when a real need appears.
```

```figure
type: layers
caption: "Familias principales."
items:
  - label: "Relacional"
    note: "Tablas, joins, ACID."
    icon: database
  - label: "Documentos"
    note: "Objetos JSON flexibles."
    icon: file
  - label: "Clave-valor"
    note: "Búsquedas rápidas por clave."
    icon: box
  - label: "Columnar ancha y grafos"
    note: "Escala o forma especial."
    icon: gear
  - label: "Búsqueda y almacenamiento de objetos"
    note: "Búsqueda de texto, archivos grandes."
    icon: cloud
```

```figure
type: compare
caption: "¿SQL o NoSQL?"
columns:
  - title: "Relacional (SQL)"
    items:
      - "Reglas y transacciones fuertes"
      - "Consultas potentes"
      - "Escalar a lo ancho es más difícil"
  - title: "NoSQL"
    items:
      - "Flexible y escala a lo ancho"
      - "Patrones de acceso simples"
      - "Menos garantías y menos consultas"
```

## Errores comunes

- Elegir una base de datos de moda antes de conocer las consultas.
- Usar una sola base de datos para todo, como guardar videos en ella.
- Ignorar la operación: copias de seguridad, actualizaciones y monitoreo.

## Pruébalo tú mismo

Lista los datos y las cinco consultas más comunes de una tienda y elige una base de datos para cada parte.
