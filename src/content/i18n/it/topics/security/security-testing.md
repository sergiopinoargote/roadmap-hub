---
title: "Test di sicurezza"
summary: 'I test di sicurezza cercano debolezze prima degli attaccanti. Combina strumenti automatici nella pipeline con la revisione umana.'
---

## Provalo come farebbe un attaccante

```yaml
# Security testing layers in a pipeline (GitHub Actions idea)
name: security
on: [push, pull_request]
jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm audit --audit-level=high        # dependencies (SCA)
      - run: npx semgrep --config auto .         # code patterns (SAST)
      - run: gitleaks detect --source .          # leaked secrets

# On a running test copy of the app (DAST)
#   OWASP ZAP baseline scan against https://staging.example.com

# By people
#   Code review with a security checklist
#   Periodic penetration test by a professional, with written permission

# ONLY test systems you own or have written permission to test.
```

```figure
type: layers
caption: "Tipi di test."
items:
  - label: "SCA"
    note: "Scansiona le dipendenze."
    icon: box
  - label: "SAST"
    note: "Legge il codice sorgente."
    icon: code
  - label: "DAST"
    note: "Attacca l'app in esecuzione."
    icon: browser
  - label: "Pen test"
    note: "Una persona prova a entrare."
    icon: user
  - label: "Code review"
    note: "Le persone vedono falle di logica."
    icon: check
```

```figure
type: compare
caption: "Strumenti o persone?"
columns:
  - title: "Strumenti automatici"
    items:
      - "Veloci e ripetibili"
      - "Trovano schemi noti"
      - "Perdono falle di logica e progettazione"
  - title: "Tester umani"
    items:
      - "Trovano abusi creativi"
      - "Capiscono la logica di business"
      - "Più lenti e costosi"
```

## Errori comuni

- Testare un sistema senza permesso scritto. Può essere illegale.
- Fare una scansione all'anno invece che a ogni modifica.
- Ignorare i risultati perché sono troppi. Dai priorità per gravità.

## Provalo tu stesso

Esegui OWASP ZAP o Semgrep su un'app di pratica volutamente vulnerabile come OWASP Juice Shop.
