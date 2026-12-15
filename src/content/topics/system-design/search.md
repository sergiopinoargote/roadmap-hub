---
title: 'Search systems'
summary: 'Search engines use an inverted index to find and rank documents by words quickly. Keep your database as the source of truth and copy data into the search index.'
resources:
  - type: docs
    title: 'Elasticsearch guide'
    url: https://www.elastic.co/guide/en/elasticsearch/reference/current/index.html
  - type: docs
    title: 'System design primer'
    url: https://github.com/donnemartin/system-design-primer
---

## Words to documents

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
caption: "Indexing and searching."
items:
  - label: "Database change"
    note: "Source of truth."
    icon: database
  - label: "Index update"
    note: "Copy to search engine."
    icon: cloud
  - label: "User query"
    note: "Words and filters."
    icon: user
  - label: "Ranked results"
    note: "Most relevant first."
    icon: check
```

```figure
type: compare
caption: "LIKE or search engine?"
columns:
  - title: "SQL LIKE"
    items:
      - "Scans all rows"
      - "No ranking or typo help"
      - "Fine for tiny data"
  - title: "Search engine"
    items:
      - "Inverted index, fast"
      - "Ranking, typos, facets"
      - "Extra system to run"
```

## Common mistakes

- Using the search engine as the main database.
- Never reindexing after a mapping change.
- Expecting instant consistency between the database and the index.

## Try it yourself

Index ten products in Meilisearch or Elasticsearch and search with a typo.
