---
title: "Sistemas de búsqueda"
summary: 'Los motores de búsqueda usan un índice invertido para encontrar y ordenar documentos por palabras con rapidez. Mantén tu base de datos como fuente de verdad y copia los datos al índice de búsqueda.'
---

## De palabras a documentos

```json
Search: find documents by words, ranked by relevance

Database LIKE '%shoes%'  -> scans every row, no ranking, no typo tolerance
Search engine (Elasticsearch, OpenSearch, Meilisearch, Postgres full-text) uses an INVERTED INDEX

Documents                         Inverted index
1: "red running shoes"            red     -> [1, 3]
2: "blue shoes"                   running -> [1]
3: "red jacket"                   shoes   -> [1, 2]
                                  blue    -> [2]      jacket -> [3]
Query "red shoes" -> docs with red [1,3] and shoes [1,2] -> doc 1 ranks first

Text analysis: lowercase, split into words, remove stop words ("the"), stem ("running" -> "run")

// Elasticsearch query
{ "query": { "bool": {
    "must":   [{ "match": { "title": "running shoes" } }],
    "filter": [{ "term": { "inStock": true } }, { "range": { "price": { "lte": 100 } } }]
}}, "size": 20 }

Architecture: the database stays the source of truth. Copy changes to the search index
(events, queue or change data capture). Search can be a few seconds behind: that is fine.
Features: ranking (BM25), typo tolerance, autocomplete, filters and facets, highlighting.
```

```figure
type: flow
caption: "Indexar y buscar."
items:
  - label: "Cambio en la base de datos"
    note: "Fuente de verdad."
    icon: database
  - label: "Actualiza el índice"
    note: "Copia al motor de búsqueda."
    icon: cloud
  - label: "Consulta del usuario"
    note: "Palabras y filtros."
    icon: user
  - label: "Resultados ordenados"
    note: "Lo más relevante primero."
    icon: check
```

```figure
type: compare
caption: "¿LIKE o motor de búsqueda?"
columns:
  - title: "SQL LIKE"
    items:
      - "Recorre todas las filas"
      - "Sin orden ni ayuda con erratas"
      - "Vale para datos mínimos"
  - title: "Motor de búsqueda"
    items:
      - "Índice invertido, rápido"
      - "Orden, erratas, facetas"
      - "Un sistema extra que operar"
```

## Errores comunes

- Usar el motor de búsqueda como base de datos principal.
- No reindexar tras cambiar el mapeo.
- Esperar consistencia inmediata entre la base de datos y el índice.

## Pruébalo tú mismo

Indexa diez productos en Meilisearch o Elasticsearch y busca con una errata.
