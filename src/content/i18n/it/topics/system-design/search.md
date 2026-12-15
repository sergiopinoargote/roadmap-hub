---
title: "Sistemi di ricerca"
summary: 'I motori di ricerca usano un indice invertito per trovare e ordinare rapidamente i documenti per parole. Tieni il database come fonte di verità e copia i dati nell''indice di ricerca.'
---

## Dalle parole ai documenti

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
caption: "Indicizzare e cercare."
items:
  - label: "Modifica nel database"
    note: "Fonte di verità."
    icon: database
  - label: "Aggiorna l'indice"
    note: "Copia nel motore di ricerca."
    icon: cloud
  - label: "Query dell'utente"
    note: "Parole e filtri."
    icon: user
  - label: "Risultati ordinati"
    note: "Prima i più rilevanti."
    icon: check
```

```figure
type: compare
caption: "LIKE o motore di ricerca?"
columns:
  - title: "SQL LIKE"
    items:
      - "Scansiona tutte le righe"
      - "Nessun ordine né aiuto con i refusi"
      - "Va bene per dati minimi"
  - title: "Motore di ricerca"
    items:
      - "Indice invertito, veloce"
      - "Ordine, refusi, faccette"
      - "Un sistema in più da gestire"
```

## Errori comuni

- Usare il motore di ricerca come database principale.
- Non reindicizzare dopo aver cambiato il mapping.
- Aspettarsi consistenza immediata tra database e indice.

## Provalo tu stesso

Indicizza dieci prodotti in Meilisearch o Elasticsearch e cerca con un refuso.
