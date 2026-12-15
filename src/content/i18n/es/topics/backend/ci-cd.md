---
title: "CI/CD"
summary: 'CI ejecuta tus comprobaciones en cada cambio. CD envía el cambio a los usuarios automáticamente cuando las comprobaciones pasan.'
---

## Un robot que comprueba y publica

La **Integración Continua** compila y prueba cada pull request. La **Entrega Continua** (o Despliegue) publica un cambio que pasa sin pasos manuales.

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
caption: "El pipeline."
items:
  - label: "Subes código"
    note: "A una rama."
    icon: code
  - label: "Compila y prueba"
    note: "Comprobaciones automáticas."
    icon: gear
  - label: "Revisa y fusiona"
    note: "Solo si está en verde."
    icon: check
  - label: "Despliega"
    note: "Publica a los usuarios."
    icon: cloud
```

```figure
type: compare
caption: "¿A mano o con pipeline?"
columns:
  - title: "A mano"
    items:
      - "Se olvidan pasos"
      - "Distinto en cada portátil"
      - "Publicaciones que dan miedo"
  - title: "Pipeline"
    items:
      - "Mismos pasos cada vez"
      - "Respuesta rápida"
      - "Publicaciones pequeñas y tranquilas"
```

## Errores comunes

- Pipelines lentos que la gente aprende a ignorar.
- Secretos escritos en el archivo del workflow. Usa el almacén de secretos.
- Desplegar sin forma de volver atrás.

## Pruébalo tú mismo

Añade un workflow a un repo que ejecute tus tests en cada pull request, luego abre un PR con un test que falle y mira cómo lo bloquea.
