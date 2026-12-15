---
title: "Ciclo di vita di sviluppo sicuro"
summary: 'Un SDLC sicuro aggiunge piccole abitudini di sicurezza a ogni passo della costruzione del software. Correggere una falla presto costa molto meno che correggerla in produzione.'
---

## Sposta la sicurezza a sinistra

```text
Secure SDLC: security in every phase, not only at the end

PLAN      Security requirements and abuse cases ("as an attacker I want to...")
DESIGN    Threat model; choose proven auth, crypto and frameworks
CODE      Secure coding rules, linters, no secrets in Git, peer review
BUILD     Dependency scan, SAST, signed builds, locked versions
TEST      Security tests, DAST, penetration test before big releases
RELEASE   Safe config, least-privilege deploy keys, rollback plan
OPERATE   Monitoring, alerts, patching, incident plan, backups

Cost of a fix: design (cheap) < code < test < production (very expensive)

Pull request checklist
[ ] Input validated and output escaped?
[ ] Permission check on the server?
[ ] No secrets or personal data in logs?
[ ] New dependency reviewed?
```

```figure
type: flow
caption: "Fasi con un compito di sicurezza ciascuna."
items:
  - label: "Pianifica"
    note: "Requisiti di sicurezza."
    icon: file
  - label: "Progetta"
    note: "Threat model."
    icon: box
  - label: "Codifica"
    note: "Revisione e linter."
    icon: code
  - label: "Testa"
    note: "Scansioni e test."
    icon: check
  - label: "Gestisci"
    note: "Monitora e applica patch."
    icon: gear
```

```figure
type: compare
caption: "Tardi o presto?"
columns:
  - title: "Sicurezza alla fine"
    items:
      - "Sorprese prima del lancio"
      - "Riscritture costose"
      - "Pressione a rilasciare comunque"
  - title: "Sicurezza in ogni fase"
    items:
      - "Correzioni piccole e precoci"
      - "Più economico"
      - "Abitudine del team"
```

## Errori comuni

- Fare di una sola persona il "cancello di sicurezza" per ogni modifica.
- Documenti lunghi che nessuno legge invece di una checklist breve nella pull request.
- Non misurare: traccia il tempo per correggere le vulnerabilità note.

## Provalo tu stesso

Aggiungi una checklist di sicurezza di quattro punti al template delle tue pull request.
