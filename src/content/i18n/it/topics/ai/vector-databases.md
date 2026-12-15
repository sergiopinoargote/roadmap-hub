---
title: "Database vettoriali"
summary: 'Un database vettoriale conserva gli embedding e trova velocemente i più vicini. È la memoria dietro la ricerca semantica e la RAG.'
---

## Cerca per vicinanza

```sql
-- Postgres + pgvector: vectors next to your normal data
CREATE EXTENSION vector;

CREATE TABLE chunks (
  id        BIGSERIAL PRIMARY KEY,
  doc_id    INTEGER,
  content   TEXT,
  embedding VECTOR(768)                 -- same size as your embedding model
);

-- Approximate nearest neighbor index (fast on millions of rows)
CREATE INDEX ON chunks USING hnsw (embedding vector_cosine_ops);

-- Find the 5 closest chunks to a question vector, only from one document
SELECT id, content, 1 - (embedding <=> $1) AS similarity
FROM chunks
WHERE doc_id = 42
ORDER BY embedding <=> $1
LIMIT 5;
```

```figure
type: flow
caption: "Come si usa."
items:
  - label: "Dividi i documenti"
    note: "In blocchi."
    icon: file
  - label: "Fai l'embedding di ogni blocco"
    note: "In vettori."
    icon: gear
  - label: "Salva i vettori"
    note: "Con testo e metadati."
    icon: database
  - label: "Interroga"
    note: "Vicini più prossimi."
    icon: check
```

```figure
type: compare
caption: "Esatta o approssimata?"
columns:
  - title: "Ricerca esatta"
    items:
      - "Confronta con ogni vettore"
      - "Risultato perfetto"
      - "Lenta con milioni"
  - title: "Approssimata (HNSW, IVF)"
    items:
      - "Usa un indice intelligente"
      - "Molto veloce"
      - "Piccola probabilità di perdere il migliore"
```

Opzioni: **pgvector** in Postgres, o archivi dedicati come Qdrant, Pinecone o Weaviate. Parti da ciò che già usi.

## Errori comuni

- Aggiungere un nuovo database quando pgvector basterebbe.
- Dimenticare filtri sui metadati, come utente o tenant, il che fa trapelare dati tra utenti.
- Blocchi troppo grandi o troppo piccoli, il che peggiora i risultati.

## Provalo tu stesso

Salva 100 testi brevi con pgvector e interrogali per significato.
