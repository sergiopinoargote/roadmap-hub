---
title: "Prompt engineering"
summary: 'Un prompt è l''istruzione che dai a un modello. Prompt chiari e specifici, con esempi e un formato di output definito, danno risultati molto migliori.'
---

## Sii chiaro, dai esempi

```text
BAD prompt
  "Summarize this."

GOOD prompt (role, task, context, format, rules, examples)
  You are a support analyst for an online shop.

  Task: summarize the customer email below for the team.

  Rules:
  - Maximum 3 bullet points.
  - Include the order number if present, otherwise write "no order".
  - Do not invent facts. If something is unclear, say "unclear".

  Output format (JSON):
  {"summary": ["..."], "order": "...", "urgency": "low|medium|high"}

  Example
  Email: "My order 4412 arrived broken, I need a refund today!"
  Output: {"summary": ["Order arrived broken", "Wants refund"], "order": "4412", "urgency": "high"}

  Email:
  """
  {email_text}
  """

Other techniques
  - Think step by step for hard problems (let it reason before the final answer)
  - Break big tasks into smaller prompts
  - Test on many examples, change one thing at a time
```

```figure
type: layers
caption: "Parti di un prompt solido."
items:
  - label: "Ruolo e compito"
    note: "Chi è, cosa fare."
    icon: user
  - label: "Contesto"
    note: "I dati di cui ha bisogno."
    icon: file
  - label: "Regole"
    note: "Cosa fare e cosa no."
    icon: lock
  - label: "Formato"
    note: "Forma esatta della risposta."
    icon: code
  - label: "Esempi"
    note: "Mostra un buon output."
    icon: check
```

```figure
type: flow
caption: "Migliora un prompt."
items:
  - label: "Scrivi la v1"
    note: "Sii specifico."
    icon: file
  - label: "Prova su esempi"
    note: "Molti, anche strani."
    icon: gear
  - label: "Leggi i fallimenti"
    note: "Perché ha sbagliato?"
    icon: warning
  - label: "Cambia una cosa"
    note: "E prova di nuovo."
    icon: check
```

## Errori comuni

- Istruzioni vaghe come "fallo meglio".
- Mescolare istruzioni e dati così il modello non li distingue. Usa dei delimitatori.
- Provare su un solo esempio e considerarlo finito.

## Provalo tu stesso

Prendi un tuo prompt vago, riscrivilo con ruolo, regole e formato e confronta 5 output.
