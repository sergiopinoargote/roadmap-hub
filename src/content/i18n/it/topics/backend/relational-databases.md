---
title: "Database relazionali"
summary: 'Un database relazionale conserva i dati in tabelle collegate da chiavi. Applica regole, così i dati restano corretti.'
---

## Tabelle che si relazionano

Ogni **tabella** contiene un tipo di cosa. Ogni riga ha una **chiave primaria**. Una **chiave esterna** punta da una tabella a un'altra, così eviti di copiare i dati.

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
caption: "Regole che il database applica."
items:
  - label: "Chiave primaria"
    note: "Ogni riga è unica."
    icon: lock
  - label: "Chiave esterna"
    note: "I collegamenti devono essere reali."
    icon: gear
  - label: "NOT NULL, CHECK"
    note: "I valori errati vengono rifiutati."
    icon: warning
  - label: "Transazioni"
    note: "Tutto o niente."
    icon: check
```

```figure
type: compare
caption: "Quando sceglierlo."
columns:
  - title: "Relazionale (PostgreSQL, MySQL)"
    items:
      - "Dati strutturati con relazioni"
      - "Consistenza forte"
      - "Query potenti con SQL"
  - title: "Altri tipi"
    items:
      - "Dati flessibili o enormi e semplici"
      - "Forme speciali come i grafi"
      - "Vedi la lezione su NoSQL"
```

## Errori comuni

- Nessun indice sulle chiavi esterne che usi per filtrare o unire.
- Salvare elenchi in una colonna di testo invece di una tabella collegata.
- Saltare i vincoli e affidarsi solo al codice dell'app.

## Provalo tu stesso

Disegna le tabelle di una biblioteca: libri, autori, iscritti e prestiti. Segna le chiavi primarie ed esterne.
