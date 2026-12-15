---
title: 'Embeddings'
summary: 'An embedding turns text, images or other data into numbers so that similar meaning ends up close together. It powers search by meaning.'
resources:
  - type: course
    title: 'Hugging Face courses'
    url: https://huggingface.co/learn
  - type: docs
    title: 'Pinecone learning centre'
    url: https://www.pinecone.io/learn/
---

## Meaning as coordinates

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
caption: "Semantic search."
items:
  - label: "Embed your documents"
    note: "Once, then store."
    icon: database
  - label: "Embed the question"
    note: "Same model."
    icon: gear
  - label: "Find nearest vectors"
    note: "Cosine similarity."
    icon: code
  - label: "Return matches"
    note: "Closest meaning."
    icon: check
```

```figure
type: compare
caption: "Keyword or semantic search?"
columns:
  - title: "Keyword search"
    items:
      - "Matches exact words"
      - "\"login\" misses \"sign in\""
      - "Fast and simple"
  - title: "Embeddings"
    items:
      - "Matches meaning"
      - "Finds paraphrases"
      - "Needs vectors and an index"
```

Use the **same model** for documents and queries. Changing the model means re-embedding everything.

## Common mistakes

- Comparing vectors from different models.
- Embedding huge documents as one vector. Split them into chunks.
- Expecting exact matches, such as an order number, to work well. Combine with keyword search.

## Try it yourself

Embed ten short sentences, then search with a question that shares no words with the best answer.
