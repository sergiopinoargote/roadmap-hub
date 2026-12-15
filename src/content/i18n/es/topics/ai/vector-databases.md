---
title: "Bases de datos vectoriales"
summary: 'Una base de datos vectorial guarda embeddings y encuentra rápido los más cercanos. Es la memoria detrás de la búsqueda semántica y RAG.'
---

## Busca por cercanía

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
caption: "Cómo se usa."
items:
  - label: "Divide los documentos"
    note: "En trozos."
    icon: file
  - label: "Haz embedding de cada trozo"
    note: "A vectores."
    icon: gear
  - label: "Guarda los vectores"
    note: "Con texto y metadatos."
    icon: database
  - label: "Consulta"
    note: "Vecinos más cercanos."
    icon: check
```

```figure
type: compare
caption: "¿Exacta o aproximada?"
columns:
  - title: "Búsqueda exacta"
    items:
      - "Compara con cada vector"
      - "Resultado perfecto"
      - "Lenta con millones"
  - title: "Aproximada (HNSW, IVF)"
    items:
      - "Usa un índice inteligente"
      - "Muy rápida"
      - "Pequeña probabilidad de perder el mejor"
```

Opciones: **pgvector** en Postgres, o almacenes dedicados como Qdrant, Pinecone o Weaviate. Empieza con lo que ya usas.

## Errores comunes

- Añadir una base de datos nueva cuando pgvector bastaría.
- Olvidar filtros de metadatos, como usuario o inquilino, lo que filtra datos entre usuarios.
- Trozos demasiado grandes o pequeños, lo que empeora los resultados.

## Pruébalo tú mismo

Guarda 100 textos cortos con pgvector y consúltalos por significado.
