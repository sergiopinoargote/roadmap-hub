---
title: "Transformer"
summary: 'Il transformer è il progetto dietro i moderni modelli linguistici. La sua idea chiave, l''attenzione, lascia che ogni token guardi tutti gli altri per capire il contesto.'
---

## Presta attenzione a ciò che conta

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
caption: "Dentro un transformer."
items:
  - label: "Token"
    note: "Pezzi di testo."
    icon: file
  - label: "Embedding"
    note: "Numeri con posizione."
    icon: box
  - label: "Attenzione"
    note: "Le parole si guardano a vicenda."
    icon: gear
  - label: "Feed-forward"
    note: "Elabora ogni posizione."
    icon: gear
  - label: "Output"
    note: "Punteggi del token successivo."
    icon: check
```

```figure
type: compare
caption: "Prima e dopo."
columns:
  - title: "Vecchie RNN"
    items:
      - "Leggono parola per parola"
      - "Lente da addestrare"
      - "Dimenticano il contesto lungo"
  - title: "Transformer"
    items:
      - "Vedono tutte le parole insieme"
      - "Paralleli su GPU"
      - "Gestiscono meglio il contesto lungo"
```

Modelli come GPT, Claude, Llama e BERT sono transformer. Una **finestra di contesto** più grande significa che più token possono fare attenzione tra loro.

## Errori comuni

- Pensare che il modello "capisca" come una persona. Calcola schemi sui token.
- Ignorare che il costo dell'attenzione cresce in fretta con input più lunghi.
- Confondere token e parole. Una parola può essere più token.

## Provalo tu stesso

Scrivi una frase con un pronome ambiguo e decidi a quali parole dovrebbe fare attenzione.
