---
title: "Scegliere un database"
summary: 'Nessun database è il migliore per tutto. Scegli in base alla forma dei dati, alle query e alle garanzie che ti servono. Se hai dubbi, parti da uno relazionale.'
---

## Scegli lo strumento per il lavoro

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
caption: "Famiglie principali."
items:
  - label: "Relazionale"
    note: "Tabelle, join, ACID."
    icon: database
  - label: "Documenti"
    note: "Oggetti JSON flessibili."
    icon: file
  - label: "Chiave-valore"
    note: "Ricerche veloci per chiave."
    icon: box
  - label: "Wide-column e grafi"
    note: "Scala o forma particolare."
    icon: gear
  - label: "Ricerca e object storage"
    note: "Ricerca testuale, file grandi."
    icon: cloud
```

```figure
type: compare
caption: "SQL o NoSQL?"
columns:
  - title: "Relazionale (SQL)"
    items:
      - "Regole e transazioni forti"
      - "Query potenti"
      - "Scalare in larghezza è più difficile"
  - title: "NoSQL"
    items:
      - "Flessibile e scala in larghezza"
      - "Accessi semplici"
      - "Meno garanzie e meno query"
```

## Errori comuni

- Scegliere un database alla moda prima di conoscere le query.
- Usare un solo database per tutto, come salvarci video.
- Ignorare l'operatività: backup, aggiornamenti e monitoraggio.

## Provalo tu stesso

Elenca i dati e le cinque query più comuni di un negozio e scegli un database per ogni parte.
