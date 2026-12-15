---
title: "Ciclo de vida de desarrollo seguro"
summary: 'Un SDLC seguro añade pequeños hábitos de seguridad a cada paso de construir software. Arreglar un fallo pronto cuesta mucho menos que arreglarlo en producción.'
---

## Mueve la seguridad hacia la izquierda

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
caption: "Fases con una tarea de seguridad cada una."
items:
  - label: "Planificar"
    note: "Requisitos de seguridad."
    icon: file
  - label: "Diseñar"
    note: "Modelo de amenazas."
    icon: box
  - label: "Programar"
    note: "Revisión y linters."
    icon: code
  - label: "Probar"
    note: "Escaneos y pruebas."
    icon: check
  - label: "Operar"
    note: "Monitorear y parchear."
    icon: gear
```

```figure
type: compare
caption: "¿Tarde o temprano?"
columns:
  - title: "Seguridad al final"
    items:
      - "Sorpresas antes del lanzamiento"
      - "Reescrituras caras"
      - "Presión para lanzar igual"
  - title: "Seguridad en cada fase"
    items:
      - "Arreglos pequeños y tempranos"
      - "Más barato"
      - "Hábito del equipo"
```

## Errores comunes

- Hacer de una sola persona la "puerta de seguridad" para cada cambio.
- Documentos largos que nadie lee en vez de un checklist corto en el pull request.
- No medir: registra el tiempo para corregir vulnerabilidades conocidas.

## Pruébalo tú mismo

Añade un checklist de seguridad de cuatro puntos a la plantilla de tus pull requests.
