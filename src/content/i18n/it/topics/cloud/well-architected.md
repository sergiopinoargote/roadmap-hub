---
title: "Progettazione well-architected"
summary: 'Un framework well-architected ti dà sei pilastri per rivedere un progetto cloud: operatività, sicurezza, affidabilità, prestazioni, costi e sostenibilità.'
---

## Una checklist per un buon progetto

```text
Well-Architected Framework: six pillars to review any cloud design (AWS; Azure and Google have similar ones)

1. Operational excellence  automate, small reversible changes, learn from incidents, runbooks
2. Security                identity, encryption, network isolation, detect and respond
3. Reliability             recover automatically, scale, test failure, backups, multi-zone
4. Performance efficiency  right resource type and size, measure, use caching and CDN
5. Cost optimization       pay for what you need, tag, right-size, commitments, delete waste
6. Sustainability          fewer idle resources, efficient regions, managed services

How to use it: for each pillar ask questions of your system
- Reliability:  What happens if one zone fails? When did we last restore a backup?
- Security:     Who can reach the database? Are secrets rotated? Is everything logged?
- Cost:         Which team owns this bill? Is anything idle?
- Performance:  Where is the bottleneck? Do we measure p95 latency?
- Operations:   Can we deploy and roll back without fear? Are alerts actionable?

Review process: workshop -> list risks (high / medium / low) -> pick top 3 fixes -> schedule -> repeat each
quarter or before a big launch. Tools: provider review tool, Trusted Advisor / Advisor, config checkers.
Pillars pull against each other (more reliability costs more): record the trade-offs you accept.
```

```figure
type: layers
caption: "Sei pilastri."
items:
  - label: "Eccellenza operativa"
    note: "Automatizza e impara."
    icon: gear
  - label: "Sicurezza"
    note: "Proteggi dati e accessi."
    icon: lock
  - label: "Affidabilità"
    note: "Ripristina e scala."
    icon: check
  - label: "Prestazioni"
    note: "Dimensione giusta, misura."
    icon: server
  - label: "Costi e sostenibilità"
    note: "Paga ciò che ti serve."
    icon: database
```

```figure
type: flow
caption: "Una revisione."
items:
  - label: "Fai le domande"
    note: "Per pilastro."
    icon: file
  - label: "Elenca i rischi"
    note: "Alti, medi, bassi."
    icon: warning
  - label: "Correggi i primi tre"
    note: "Pianificali."
    icon: gear
  - label: "Ripeti"
    note: "Ogni trimestre."
    icon: check
```

## Errori comuni

- Rivedere una sola volta e mai più.
- Concentrarsi su un pilastro, come i costi, ignorando gli altri.
- Elencare rischi senza responsabili né date.

## Provalo tu stesso

Rispondi a due domande per ogni pilastro per un'app che conosci e trova i tuoi tre rischi maggiori.
