---
title: "Cos'è DevOps"
summary: 'DevOps è un modo di lavorare in cui sviluppatori e operations condividono la responsabilità e usano l''automazione per consegnare modifiche piccole, sicure e frequenti.'
---

## Costruiscilo, gestiscilo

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
caption: "Il ciclo DevOps."
items:
  - label: "Codice"
    note: "Commit piccoli."
    icon: code
  - label: "Build e test"
    note: "Automatici."
    icon: gear
  - label: "Distribuisci"
    note: "Frequente e sicuro."
    icon: cloud
  - label: "Monitora e impara"
    note: "Feedback al team."
    icon: check
```

```figure
type: compare
caption: "Muri o un solo team?"
columns:
  - title: "Team separati"
    items:
      - "Passaggi di consegne e attese"
      - "Colpe quando qualcosa si rompe"
      - "Rilasci grandi e rari"
  - title: "DevOps"
    items:
      - "Responsabilità condivisa"
      - "Automazione e feedback"
      - "Rilasci piccoli e frequenti"
```

## Errori comuni

- Rinominare il team operations "DevOps" senza cambiare altro.
- Comprare strumenti senza cambiare come collabora la gente.
- Misurare solo la velocità e ignorare errori e ripristino.

## Provalo tu stesso

Scrivi i passaggi da "commit" a "in produzione" per un progetto che conosci e segna quali sono manuali.
