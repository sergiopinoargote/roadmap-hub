---
title: 'Vector databases'
summary: 'A vector database stores embeddings and finds the closest ones quickly. It is the memory behind semantic search and RAG.'
resources:
  - type: docs
    title: 'pgvector'
    url: https://github.com/pgvector/pgvector
  - type: docs
    title: 'Pinecone learning centre'
    url: https://www.pinecone.io/learn/
---

## Search by closeness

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
caption: "How it is used."
items:
  - label: "Split documents"
    note: "Into chunks."
    icon: file
  - label: "Embed each chunk"
    note: "To vectors."
    icon: gear
  - label: "Store vectors"
    note: "With text and metadata."
    icon: database
  - label: "Query"
    note: "Nearest neighbors."
    icon: check
```

```figure
type: compare
caption: "Exact or approximate?"
columns:
  - title: "Exact search"
    items:
      - "Compares with every vector"
      - "Perfect result"
      - "Slow on millions"
  - title: "Approximate (HNSW, IVF)"
    items:
      - "Uses a smart index"
      - "Very fast"
      - "Tiny chance to miss the best"
```

Options: **pgvector** in Postgres, or dedicated stores such as Qdrant, Pinecone or Weaviate. Start with what you already run.

## Common mistakes

- Adding a new database when pgvector would do.
- Forgetting metadata filters, such as user or tenant, which leaks data between users.
- Chunks that are too big or too small, which hurts results.

## Try it yourself

Store 100 short texts with pgvector and query them by meaning.
