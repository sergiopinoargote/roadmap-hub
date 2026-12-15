---
title: "Pipeline CI/CD"
summary: 'CI/CD compila, testa e distribuisce il tuo codice automaticamente a ogni modifica, così i rilasci diventano piccoli, frequenti e a basso rischio.'
---

## Dal commit alla produzione

```yaml
CI/CD: automate build, test and release

CI  Continuous Integration: every push is built and tested automatically (merge small, merge often)
CD  Continuous Delivery:    every passing build can be released with one click
    Continuous Deployment:  every passing build is released automatically

Pipeline: commit -> build -> unit tests -> lint/security scan -> package (image) -> deploy staging
          -> integration tests -> deploy production -> smoke test

# .github/workflows/ci.yml  (GitHub Actions)
name: ci
on:
  pull_request:
  push: { branches: [main] }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production         # can require manual approval
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh
        env: { DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }} }

Rules of a good pipeline: fast (under ~10 min), reliable (fix flaky tests), the same artifact
moves through all stages (build once, deploy many), secrets in the CI secret store,
fail the build on test or security failures, easy rollback.
```

```figure
type: flow
caption: "Una pipeline."
items:
  - label: "Commit"
    note: "Push o pull request."
    icon: code
  - label: "Build e test"
    note: "Controlli automatici."
    icon: gear
  - label: "Pacchetto"
    note: "Un unico artefatto."
    icon: box
  - label: "Deploy"
    note: "Staging poi produzione."
    icon: cloud
```

```figure
type: compare
caption: "Delivery o deployment?"
columns:
  - title: "Continuous delivery"
    items:
      - "Sempre rilasciabile"
      - "Una persona approva il rilascio"
      - "Adatto a team regolamentati"
  - title: "Continuous deployment"
    items:
      - "Ogni build verde va in produzione"
      - "Nessun passaggio manuale"
      - "Richiede test e monitoraggio solidi"
```

## Errori comuni

- Pipeline lente e instabili che la gente impara a ignorare.
- Ricostruire per ogni ambiente invece di promuovere un artefatto.
- Segreti stampati nei log o salvati nel repository.

## Provalo tu stesso

Crea un workflow che esegue lint e test a ogni pull request e blocca il merge se falliscono.
