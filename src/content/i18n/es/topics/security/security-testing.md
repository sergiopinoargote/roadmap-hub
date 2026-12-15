---
title: "Pruebas de seguridad"
summary: 'Las pruebas de seguridad buscan debilidades antes que los atacantes. Combina herramientas automáticas en tu pipeline con revisión humana.'
---

## Pruébalo como lo haría un atacante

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
caption: "Tipos de pruebas."
items:
  - label: "SCA"
    note: "Escanea tus dependencias."
    icon: box
  - label: "SAST"
    note: "Lee tu código fuente."
    icon: code
  - label: "DAST"
    note: "Ataca la app en ejecución."
    icon: browser
  - label: "Pen test"
    note: "Una persona intenta entrar."
    icon: user
  - label: "Revisión de código"
    note: "Las personas ven fallos de lógica."
    icon: check
```

```figure
type: compare
caption: "¿Herramientas o personas?"
columns:
  - title: "Herramientas automáticas"
    items:
      - "Rápidas y repetibles"
      - "Detectan patrones conocidos"
      - "Pasan por alto fallos de lógica y diseño"
  - title: "Testers humanos"
    items:
      - "Encuentran abusos creativos"
      - "Entienden la lógica de negocio"
      - "Más lentos y caros"
```

## Errores comunes

- Probar un sistema sin permiso por escrito. Puede ser ilegal.
- Hacer un escaneo al año en vez de en cada cambio.
- Ignorar los resultados porque son demasiados. Prioriza por gravedad.

## Pruébalo tú mismo

Ejecuta OWASP ZAP o Semgrep en una app de práctica deliberadamente vulnerable como OWASP Juice Shop.
