---
title: "Embedding"
summary: 'Un embedding trasforma testo, immagini o altri dati in numeri così che significati simili finiscano vicini. Alimenta la ricerca per significato.'
---

## Il significato come coordinate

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
caption: "Ricerca semantica."
items:
  - label: "Fai l'embedding dei documenti"
    note: "Una volta e salva."
    icon: database
  - label: "Fai l'embedding della domanda"
    note: "Stesso modello."
    icon: gear
  - label: "Trova i vettori più vicini"
    note: "Similarità del coseno."
    icon: code
  - label: "Restituisci i risultati"
    note: "Significato più vicino."
    icon: check
```

```figure
type: compare
caption: "Ricerca per parole o semantica?"
columns:
  - title: "Ricerca per parole"
    items:
      - "Corrisponde a parole esatte"
      - "\"login\" non trova \"accesso\""
      - "Veloce e semplice"
  - title: "Embedding"
    items:
      - "Corrisponde per significato"
      - "Trova parafrasi"
      - "Richiede vettori e un indice"
```

Usa lo **stesso modello** per documenti e query. Cambiare modello significa ricalcolare tutti gli embedding.

## Errori comuni

- Confrontare vettori di modelli diversi.
- Fare l'embedding di documenti enormi come un unico vettore. Dividili in blocchi.
- Aspettarsi che corrispondenze esatte, come un numero d'ordine, funzionino bene. Combina con la ricerca per parole.

## Provalo tu stesso

Fai l'embedding di dieci frasi brevi, poi cerca con una domanda che non condivide parole con la risposta migliore.
