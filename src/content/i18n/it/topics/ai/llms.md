---
title: "Modelli linguistici di grandi dimensioni"
summary: 'Un modello linguistico di grandi dimensioni (LLM) è un transformer addestrato su enormi quantità di testo per prevedere il token successivo. Da questa sola abilità nascono scrivere, programmare, riassumere e rispondere.'
---

## Un ottimo predittore della parola successiva

```text
How an LLM writes

Prompt:   "The capital of France is"
Tokens:   [The] [ capital] [ of] [ France] [ is]
Model:    scores for the next token ->  " Paris" 92%   " a" 3%   " the" 1% ...
Pick one: " Paris"   (temperature controls how adventurous the pick is)
Repeat:   "The capital of France is Paris"  ->  next: "." -> next: end

Temperature
  0.0  almost always the top choice: stable, good for facts and code
  0.7  some variety: good for writing and ideas
  1.5  wild and often nonsense

Key facts
  - It predicts text, so it can sound sure and still be wrong (hallucination).
  - It knows only what was in its training data, up to a cutoff date.
  - It sees only the context window you give it: past that, it forgets.
  - Cost and speed are counted in tokens.
```

```figure
type: flow
caption: "Fasi di addestramento."
items:
  - label: "Pre-addestramento"
    note: "Prevedere testo da web, libri, codice."
    icon: database
  - label: "Messa a punto sulle istruzioni"
    note: "Impara a seguire le richieste."
    icon: gear
  - label: "Allineamento"
    note: "Preferisce risposte utili e sicure."
    icon: check
  - label: "Lo usi tu"
    note: "Entra un prompt, esce testo."
    icon: terminal
```

```figure
type: layers
caption: "Punti di forza e limiti."
items:
  - label: "Bravo in"
    note: "Linguaggio, riassunti, codice, brainstorming."
    icon: check
  - label: "Debole in"
    note: "Fatti esatti, matematica senza strumenti, notizie recenti."
    icon: warning
  - label: "Rischio"
    note: "Risposte sbagliate dette con sicurezza."
    icon: warning
  - label: "Aiuto"
    note: "Dai contesto, usa strumenti, verifica."
    icon: gear
```

## Errori comuni

- Trattare l'output come vero senza controllare.
- Incollare dati privati in strumenti che non controlli.
- Aspettarsi che conosca i dati della tua azienda. Devi fornirli (vedi RAG).

## Provalo tu stesso

Fai la stessa domanda più volte a temperatura bassa e alta e confronta le risposte.
