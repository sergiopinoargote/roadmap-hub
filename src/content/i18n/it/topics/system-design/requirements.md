---
title: "Chiarire i requisiti"
summary: 'Prima di progettare, scrivi cosa deve fare il sistema e con quale qualità. Requisiti chiari evitano di costruire la cosa sbagliata.'
---

## Chiedi prima di disegnare

```text
Requirements: decide WHAT before HOW

Functional (what it does)
- Users can post a short message (max 280 chars)
- Users can follow others and see a timeline

Non-functional (how well it does it)
- Scale:        1 million daily users, 100 posts/second at peak
- Latency:      timeline loads in < 300 ms (p95)
- Availability: 99.9% (about 8.7 hours of downtime per year)
- Consistency:  a new post may take a few seconds to reach followers
- Security:     only the owner can delete a post

Out of scope (for now): direct messages, video, ads

Questions to ask first
1. Who uses it and how many?     2. What is the most important action?
3. What can be slow or wrong?    4. What can never be lost?
```

```figure
type: compare
caption: "Due tipi di requisito."
columns:
  - title: "Funzionale"
    items:
      - "Cosa fa il sistema"
      - "Pubblicare, seguire, cercare"
      - "Si verifica con le funzioni"
  - title: "Non funzionale"
    items:
      - "Con che qualità lo fa"
      - "Velocità, scala, disponibilità, sicurezza"
      - "Guida l'architettura"
```

```figure
type: flow
caption: "Inizio di ogni progetto."
items:
  - label: "Chiarisci"
    note: "Fai domande."
    icon: user
  - label: "Scrivi i requisiti"
    note: "Numeri, non sensazioni."
    icon: file
  - label: "Fissa i limiti"
    note: "Cosa è escluso."
    icon: warning
  - label: "Progetta"
    note: "Ora disegna."
    icon: gear
```

## Errori comuni

- Saltare alle tecnologie senza conoscere i numeri.
- Obiettivi vaghi come "veloce" o "scalabile" senza cifra.
- Progettare per un milione di utenti quando ne hai cento.

## Provalo tu stesso

Scrivi requisiti funzionali e non funzionali per un accorciatore di URL, con numeri.
