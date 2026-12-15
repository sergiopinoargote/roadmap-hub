---
title: "Embeddings"
summary: 'Un embedding convierte texto, imágenes u otros datos en números para que los significados parecidos queden cerca. Impulsa la búsqueda por significado.'
---

## El significado como coordenadas

```python
# An embedding turns text into a list of numbers that captures meaning
# Similar meaning -> close vectors, even with different words
texts = ['How do I reset my password?', 'I forgot my login', 'Best pizza recipe']

# vectors = embed(texts)     # from an embeddings API or a local model
# Each vector has hundreds or thousands of numbers, e.g. 768

import numpy as np
def cosine(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# cosine(vectors[0], vectors[1])  ->  0.84   (same topic)
# cosine(vectors[0], vectors[2])  ->  0.12   (different topic)

# Semantic search = embed the question, find the nearest vectors
# query_vec = embed(['I can't sign in'])
# scores = [cosine(query_vec, v) for v in vectors]
# best = texts[int(np.argmax(scores))]
```

```figure
type: flow
caption: "Búsqueda semántica."
items:
  - label: "Haz embeddings de tus documentos"
    note: "Una vez y guarda."
    icon: database
  - label: "Haz embedding de la pregunta"
    note: "Mismo modelo."
    icon: gear
  - label: "Busca los vectores más cercanos"
    note: "Similitud del coseno."
    icon: code
  - label: "Devuelve coincidencias"
    note: "Significado más cercano."
    icon: check
```

```figure
type: compare
caption: "¿Búsqueda por palabras o semántica?"
columns:
  - title: "Búsqueda por palabras"
    items:
      - "Coincide con palabras exactas"
      - "\"login\" no encuentra \"iniciar sesión\""
      - "Rápida y simple"
  - title: "Embeddings"
    items:
      - "Coincide por significado"
      - "Encuentra paráfrasis"
      - "Necesita vectores y un índice"
```

Usa el **mismo modelo** para documentos y consultas. Cambiar de modelo significa recalcular todos los embeddings.

## Errores comunes

- Comparar vectores de modelos distintos.
- Hacer embedding de documentos enormes como un solo vector. Divídelos en trozos.
- Esperar que coincidencias exactas, como un número de pedido, funcionen bien. Combina con búsqueda por palabras.

## Pruébalo tú mismo

Haz embeddings de diez frases cortas y busca con una pregunta que no comparta palabras con la mejor respuesta.
