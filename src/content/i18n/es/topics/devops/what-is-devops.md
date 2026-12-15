---
title: "Qué es DevOps"
summary: 'DevOps es una forma de trabajar donde desarrolladores y operaciones comparten responsabilidad y usan automatización para entregar cambios pequeños, seguros y frecuentes.'
---

## Constrúyelo, opéralo

```text
DevOps = development + operations working as ONE team, with automation, to ship small changes safely and often

The loop
Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor -> (learn) -> Plan

Core ideas
- Collaboration: the team that builds it also runs it ("you build it, you run it")
- Automation: build, test, deploy and infrastructure without manual steps
- Small, frequent changes: less risk than one big release
- Fast feedback: tests and monitoring tell you quickly what broke
- Blameless learning: fix the system, not the person

DORA metrics (how good is our delivery?)
Deployment frequency    how often we release                 elite: many times a day
Lead time for changes   commit -> running in production      elite: under 1 day
Change failure rate     % of releases that cause a problem   elite: 0-15%
Time to restore         how fast we recover                  elite: under 1 hour

Typical toolchain: Git, CI/CD (GitHub Actions), Docker, Kubernetes, Terraform, Prometheus/Grafana.
DevOps is a culture first and tools second: buying tools does not make a DevOps team.
```

```figure
type: flow
caption: "El ciclo DevOps."
items:
  - label: "Código"
    note: "Commits pequeños."
    icon: code
  - label: "Construir y probar"
    note: "Automático."
    icon: gear
  - label: "Desplegar"
    note: "Frecuente y seguro."
    icon: cloud
  - label: "Monitorear y aprender"
    note: "Feedback al equipo."
    icon: check
```

```figure
type: compare
caption: "¿Muros o un solo equipo?"
columns:
  - title: "Equipos separados"
    items:
      - "Traspasos y esperas"
      - "Culpas cuando algo falla"
      - "Lanzamientos grandes y raros"
  - title: "DevOps"
    items:
      - "Responsabilidad compartida"
      - "Automatización y feedback"
      - "Lanzamientos pequeños y frecuentes"
```

## Errores comunes

- Renombrar al equipo de operaciones como "DevOps" y no cambiar nada más.
- Comprar herramientas sin cambiar cómo colabora la gente.
- Medir solo la velocidad e ignorar fallos y recuperación.

## Pruébalo tú mismo

Escribe los pasos desde "commit" hasta "en producción" de un proyecto que conozcas y marca cuáles son manuales.
