---
title: "Alertas y guardias"
summary: 'Una buena alerta avisa a una persona solo de problemas que los usuarios sienten y que alguien puede resolver, con un runbook adjunto. Demasiadas alertas enseñan a la gente a ignorarlas.'
---

## Avisa por síntomas

```yaml
Alerting: wake a human only when users are (or soon will be) hurt

Alert on SYMPTOMS (what users feel), not on every cause
GOOD: error rate > 2% for 5 min | p95 latency > 800 ms for 10 min | checkout success < 95%
BAD:  CPU > 70% for 1 minute | one pod restarted | disk 60% full

Every page must be: urgent, actionable, real, and linked to a runbook.

# Prometheus alert rule
groups:
- name: api
  rules:
  - alert: HighErrorRate
    expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) > 0.02
    for: 5m                                   # must last 5 minutes: avoids flapping
    labels: { severity: page, team: shop }
    annotations:
      summary: "5xx rate is {{ $value | humanizePercentage }}"
      runbook: https://wiki.example.com/runbooks/high-error-rate

# Alertmanager routing
route:
  receiver: slack-shop
  routes:
  - matchers: [severity="page"]
    receiver: pagerduty-shop            # wakes the on-call engineer
  group_by: [alertname, team]           # one message for many related alerts
  repeat_interval: 4h
inhibit_rules:                          # if the whole cluster is down, mute the pod alerts
- source_matchers: [alertname="ClusterDown"]
  target_matchers: [severity="warning"]
  equal: [cluster]

Severity levels: page (act now) | ticket (fix in working hours) | info (dashboard only)
SLO burn-rate alerts: page when the error budget is burning too fast.
Review alerts monthly: delete the noisy ones, fix the cause of repeated ones. Alert fatigue kills reliability.
```

```figure
type: flow
caption: "Camino de una alerta."
items:
  - label: "La métrica cruza el umbral"
    note: "Durante un tiempo."
    icon: database
  - label: "Salta la alerta"
    note: "Agrupada y enrutada."
    icon: warning
  - label: "Se avisa a la guardia"
    note: "La severidad decide cómo."
    icon: user
  - label: "El runbook guía la solución"
    note: "Luego revisa la alerta."
    icon: check
```

```figure
type: layers
caption: "Severidad."
items:
  - label: "Aviso urgente"
    note: "Actúa ya."
    icon: warning
  - label: "Ticket"
    note: "Arréglalo en horario laboral."
    icon: file
  - label: "Info"
    note: "Solo en el panel."
    icon: browser
```

## Errores comunes

- Alertas sobre causas, como CPU alta, en vez de síntomas visibles para el usuario.
- Sin duración `for`, y los picos cortos despiertan a la gente.
- Alertas sin responsable y sin runbook.

## Pruébalo tú mismo

Escribe una alerta para la tasa de errores de un servicio, con duración y enlace a un runbook.
