---
title: "Prácticas de SRE"
summary: 'SRE aplica ingeniería de software a las operaciones. Usa SLI y SLO para fijar un objetivo de fiabilidad y un presupuesto de errores para equilibrar nuevas funciones y estabilidad.'
---

## Fiabilidad con números

```yaml
SRE (Site Reliability Engineering): treat operations as a software problem, with numbers

SLI  Service Level Indicator   a measurement:   % of requests that succeed in under 300 ms
SLO  Service Level Objective   your target:     99.9% of requests good over 30 days
SLA  Service Level Agreement   a contract with penalties, looser than the SLO (e.g. 99.5%)

Error budget = 100% - SLO = 0.1%   ->  about 43 minutes of "bad" per 30 days (at 99.9%)
- Budget left: ship features faster, take risks
- Budget spent: freeze risky releases, work on reliability
This turns "reliability vs speed" from an argument into a shared number.

Burn-rate alert: page when you consume the budget much faster than planned (e.g. 2% of the monthly budget in 1 hour).

Toil = manual, repetitive, automatable work with no lasting value. Keep it under ~50% of SRE time; automate the rest.

Practices
- Monitoring on golden signals, alerts on SLO burn
- Incident response + blameless postmortems, with tracked action items
- Capacity planning and load testing; gradual rollouts; automatic rollback
- On-call that is sustainable: rotations, handoffs, runbooks, compensation, limits on pages per shift
- Chaos engineering / game days: break things on purpose to learn
- Production readiness reviews before a new service launches

# Example SLO definition
service: checkout
sli: good_requests / valid_requests    # good = status < 500 and latency < 300 ms
slo: 99.9
window: 30d
Pick SLOs users would notice, not 100%. 100% is the wrong target: it is too costly and blocks all change.
```

```figure
type: layers
caption: "Términos clave."
items:
  - label: "SLI"
    note: "Lo que mides."
    icon: database
  - label: "SLO"
    note: "La meta que fijas."
    icon: check
  - label: "SLA"
    note: "Un contrato con penalizaciones."
    icon: file
  - label: "Presupuesto de errores"
    note: "La poca fiabilidad permitida."
    icon: warning
```

```figure
type: flow
caption: "Usar el presupuesto."
items:
  - label: "Mide el SLI"
    note: "Peticiones buenas frente al total."
    icon: database
  - label: "Compara con el SLO"
    note: "¿Queda presupuesto?"
    icon: gear
  - label: "Queda presupuesto"
    note: "Entrega más rápido."
    icon: check
  - label: "Se agotó"
    note: "Céntrate en la fiabilidad."
    icon: warning
```

## Errores comunes

- Apuntar al 100%, demasiado caro y bloquea todo cambio.
- SLO sobre números internos que los usuarios no sienten.
- Dejar crecer el toil hasta que el equipo solo apague fuegos.

## Pruébalo tú mismo

Define un SLI y un SLO para un servicio que conozcas y calcula cuántos minutos de presupuesto de errores tiene al mes.
