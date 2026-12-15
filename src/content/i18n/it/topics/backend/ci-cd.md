---
title: "CI/CD"
summary: 'La CI esegue i controlli a ogni modifica. La CD rilascia la modifica agli utenti automaticamente quando i controlli passano.'
---

## Un robot che controlla e rilascia

L'**Integrazione Continua** compila e testa ogni pull request. La **Consegna Continua** (o Deployment) rilascia una modifica che passa senza passaggi manuali.

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

```figure
type: flow
caption: "La pipeline."
items:
  - label: "Invii il codice"
    note: "A un branch."
    icon: code
  - label: "Compila e testa"
    note: "Controlli automatici."
    icon: gear
  - label: "Revisiona e unisci"
    note: "Solo se è verde."
    icon: check
  - label: "Rilascia"
    note: "Pubblica agli utenti."
    icon: cloud
```

```figure
type: compare
caption: "A mano o con pipeline?"
columns:
  - title: "A mano"
    items:
      - "I passaggi vengono dimenticati"
      - "Diverso su ogni portatile"
      - "Rilasci che fanno paura"
  - title: "Pipeline"
    items:
      - "Stessi passaggi ogni volta"
      - "Feedback veloce"
      - "Rilasci piccoli e tranquilli"
```

## Errori comuni

- Pipeline lente che le persone imparano a ignorare.
- Segreti scritti nel file del workflow. Usa l'archivio dei segreti.
- Rilasciare senza un modo per tornare indietro.

## Provalo tu stesso

Aggiungi un workflow a un repo che esegua i test a ogni pull request, poi apri una PR con un test che fallisce e guarda come la blocca.
