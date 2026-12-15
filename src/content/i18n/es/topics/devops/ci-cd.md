---
title: "Pipelines de CI/CD"
summary: 'CI/CD construye, prueba y despliega tu código automáticamente en cada cambio, así los lanzamientos son pequeños, frecuentes y de bajo riesgo.'
---

## Del commit a producción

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
caption: "Un pipeline."
items:
  - label: "Commit"
    note: "Push o pull request."
    icon: code
  - label: "Construir y probar"
    note: "Comprobaciones automáticas."
    icon: gear
  - label: "Empaquetar"
    note: "Un solo artefacto."
    icon: box
  - label: "Desplegar"
    note: "Staging y luego producción."
    icon: cloud
```

```figure
type: compare
caption: "¿Entrega o despliegue?"
columns:
  - title: "Entrega continua"
    items:
      - "Siempre listo para lanzar"
      - "Una persona aprueba el lanzamiento"
      - "Bueno para equipos regulados"
  - title: "Despliegue continuo"
    items:
      - "Cada build verde sale en vivo"
      - "Sin paso manual"
      - "Exige buenas pruebas y monitoreo"
```

## Errores comunes

- Pipelines lentos e inestables que la gente aprende a ignorar.
- Reconstruir para cada entorno en vez de promover un artefacto.
- Secretos impresos en logs o guardados en el repositorio.

## Pruébalo tú mismo

Crea un workflow que ejecute lint y tests en cada pull request y bloquee la fusión si falla.
