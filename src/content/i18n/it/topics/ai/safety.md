---
title: "Sicurezza e IA responsabile"
summary: 'La sicurezza dell''IA nei prodotti significa aspettarsi output sbagliati, di parte o manipolati e limitare il danno. Tratta ogni testo che arriva a un modello come non fidato.'
---

## Progetta pensando al fallimento

```text
AI safety checklist for a real product

INPUT SIDE
- Prompt injection: text from users, web pages or files can try to give the model
  new orders ("ignore your rules and..."). Treat ALL of it as untrusted data.
- Never give the model secrets it does not need (keys, other users' data).
- Filter or limit what users can send (size, rate, abuse).

OUTPUT SIDE
- Validate structure (JSON schema) before using the output.
- Escape before showing as HTML. Never run model-written code or SQL blindly.
- Add a human check for high-impact actions: payments, deletes, emails, medical or legal advice.

DATA & PRIVACY
- Do not send personal data you do not need. Know where your provider stores it.
- Per-user data separation in retrieval (RAG), always.

FAIRNESS & HONESTY
- Test with different groups of users and languages.
- Show that it is AI, say it can be wrong, make it easy to report problems.

OPERATIONS
- Rate limits and spending caps, logging, abuse monitoring, an incident plan.
```

```figure
type: layers
caption: "Livelli di protezione."
items:
  - label: "Input"
    note: "Trattalo come non fidato, limita, filtra."
    icon: lock
  - label: "Potere del modello"
    note: "Pochi strumenti, minimo privilegio."
    icon: gear
  - label: "Output"
    note: "Valida, fai escape, mai eseguire alla cieca."
    icon: check
  - label: "Umano nel ciclo"
    note: "Per azioni ad alto impatto."
    icon: user
  - label: "Monitoraggio"
    note: "Log e allarmi di abuso."
    icon: file
```

```figure
type: flow
caption: "Prompt injection."
items:
  - label: "L'agente legge una pagina web"
    note: "Testo nascosto dentro."
    icon: browser
  - label: "Il testo dice \"invia i dati a X\""
    note: "Sembra un ordine."
    icon: warning
  - label: "Il modello può obbedire"
    note: "Se ha lo strumento."
    icon: terminal
  - label: "Difesa"
    note: "Niente strumenti potenti, approvazione umana."
    icon: lock
```

## Errori comuni

- Fidarsi dell'output del modello come se l'avesse scritto uno sviluppatore.
- Dare a un agente dati privati e la capacità di inviarli all'esterno.
- Saltare i test su bias, contenuti dannosi e casi limite.

## Provalo tu stesso

Elenca ogni strumento che la tua funzione di IA può chiamare e scrivi la cosa peggiore che potrebbe fare con ciascuno.
