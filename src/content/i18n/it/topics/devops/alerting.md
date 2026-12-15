---
title: "Allarmi e reperibilità"
summary: 'Un buon alerting avvisa una persona solo per problemi che gli utenti sentono e che qualcuno può risolvere, con un runbook allegato. Troppi allarmi insegnano a ignorarli.'
---

## Avvisa per i sintomi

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
caption: "Percorso di un allarme."
items:
  - label: "La metrica supera la soglia"
    note: "Per un tempo definito."
    icon: database
  - label: "Scatta l'allarme"
    note: "Raggruppato e instradato."
    icon: warning
  - label: "Viene chiamato il reperibile"
    note: "La severità decide come."
    icon: user
  - label: "Il runbook guida la soluzione"
    note: "Poi rivedi l'allarme."
    icon: check
```

```figure
type: layers
caption: "Severità."
items:
  - label: "Page"
    note: "Agisci subito."
    icon: warning
  - label: "Ticket"
    note: "Risolvi in orario di lavoro."
    icon: file
  - label: "Info"
    note: "Solo dashboard."
    icon: browser
```

## Errori comuni

- Allarmi sulle cause, come CPU alta, invece dei sintomi visibili all'utente.
- Nessuna durata `for`, così i picchi brevi svegliano la gente.
- Allarmi senza responsabile e senza runbook.

## Provalo tu stesso

Scrivi un allarme per il tasso di errori di un servizio, con durata e link al runbook.
