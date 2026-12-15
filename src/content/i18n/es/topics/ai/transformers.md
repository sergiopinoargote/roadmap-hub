---
title: "Transformers"
summary: 'El transformer es el diseño detrás de los modelos de lenguaje modernos. Su idea clave, la atención, deja que cada token mire a todos los demás para entender el contexto.'
---

## Presta atención a lo que importa

```text
Self-attention in words

Sentence: "The animal didn't cross the street because it was too tired"

Question: what does "it" refer to?
A transformer lets every word look at every other word and decide how much to
pay attention to each one:

  it  ->  animal 0.62 | street 0.05 | tired 0.20 | ...   (weights add up to 1)

Each word becomes a mix of the words it attends to, so the vector for "it"
now carries information about "animal".

Pieces
  tokens -> embeddings + position -> [ attention -> feed-forward ] x N layers -> output
  Many attention "heads" look for different relations at the same time.
  All positions are processed in parallel, so training scales well on GPUs.
```

```figure
type: flow
caption: "Dentro de un transformer."
items:
  - label: "Tokens"
    note: "Trozos de texto."
    icon: file
  - label: "Embeddings"
    note: "Números con posición."
    icon: box
  - label: "Atención"
    note: "Las palabras se miran entre sí."
    icon: gear
  - label: "Feed-forward"
    note: "Procesa cada posición."
    icon: gear
  - label: "Salida"
    note: "Puntuaciones del siguiente token."
    icon: check
```

```figure
type: compare
caption: "Antes y después."
columns:
  - title: "RNN antiguas"
    items:
      - "Leen palabra por palabra"
      - "Lentas de entrenar"
      - "Olvidan el contexto largo"
  - title: "Transformers"
    items:
      - "Ven todas las palabras a la vez"
      - "Paralelos en GPU"
      - "Manejan mejor el contexto largo"
```

Modelos como GPT, Claude, Llama y BERT son transformers. Una **ventana de contexto** más grande significa que más tokens pueden atenderse entre sí.

## Errores comunes

- Pensar que el modelo "entiende" como una persona. Calcula patrones sobre tokens.
- Ignorar que el costo de la atención crece rápido con entradas más largas.
- Confundir tokens con palabras. Una palabra puede ser varios tokens.

## Pruébalo tú mismo

Escribe una frase con un pronombre ambiguo y decide a qué palabras debería atender.
