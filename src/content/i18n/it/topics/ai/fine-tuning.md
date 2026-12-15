---
title: "Fine-tuning"
summary: 'Il fine-tuning continua ad addestrare un modello sui tuoi esempi perché adotti uno stile, un formato o una competenza. Prova prima con prompt e RAG.'
---

## Insegna il tuo schema a un modello

```json
# Fine-tuning data: many examples of the behavior you want (JSON Lines)
{"messages":[
  {"role":"system","content":"You write product titles in our brand style."},
  {"role":"user","content":"Blue cotton t-shirt, men, size L"},
  {"role":"assistant","content":"Classic Blue Tee | 100% Cotton | Men's L"}]}
{"messages":[ ... another example ... ]}

# Rules of thumb
# - Try prompting and RAG first. They are cheaper and faster to change.
# - Quality beats quantity: a few hundred clean, consistent examples can be enough.
# - Hold out some examples to test on.
# - LoRA / QLoRA trains small add-on weights, so it needs far less GPU memory.

# Workflow
# 1. Define the task and a test set  2. Baseline with prompting
# 3. Prepare data  4. Train (provider API or LoRA on your GPU)
# 5. Evaluate against the baseline  6. Deploy and monitor
```

```figure
type: flow
caption: "Flusso di fine-tuning."
items:
  - label: "Definisci compito e test"
    note: "Cos'è il successo?"
    icon: check
  - label: "Baseline"
    note: "Prova prima un prompt."
    icon: file
  - label: "Prepara i dati"
    note: "Esempi puliti."
    icon: database
  - label: "Addestra"
    note: "LoRA o API del provider."
    icon: gear
  - label: "Valuta"
    note: "Batte la baseline?"
    icon: check
```

```figure
type: compare
caption: "Quando aiuta."
columns:
  - title: "Buoni motivi"
    items:
      - "Stile o formato coerente"
      - "Prompt brevi ad alto volume"
      - "Compito ristretto e specializzato"
  - title: "Motivi deboli"
    items:
      - "Insegnare fatti nuovi (usa RAG)"
      - "Correggere un cattivo prompt"
      - "Avere pochissimi esempi"
```

## Errori comuni

- Fare fine-tuning prima di provare un buon prompt.
- Esempi di addestramento rumorosi o incoerenti.
- Nessun set di test riservato, quindi nessuna prova del miglioramento.

## Provalo tu stesso

Scrivi 20 esempi input-output per un compito ristretto e prova prima una baseline solo con prompt.
