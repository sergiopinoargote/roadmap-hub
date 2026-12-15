---
title: 'Alerting and on-call'
summary: 'Good alerting notifies a person only for problems users feel and that someone can act on, with a runbook attached. Too many alerts teach people to ignore them.'
resources:
  - type: docs
    title: 'Service level objectives'
    url: https://sre.google/sre-book/service-level-objectives/
  - type: docs
    title: 'Google SRE book'
    url: https://sre.google/sre-book/table-of-contents/
---

## Page for symptoms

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
caption: "Alert path."
items:
  - label: "Metric crosses threshold"
    note: "For a set time."
    icon: database
  - label: "Alert fires"
    note: "Grouped and routed."
    icon: warning
  - label: "On-call is paged"
    note: "Severity decides how."
    icon: user
  - label: "Runbook guides the fix"
    note: "Then review the alert."
    icon: check
```

```figure
type: layers
caption: "Severity."
items:
  - label: "Page"
    note: "Act now."
    icon: warning
  - label: "Ticket"
    note: "Fix in working hours."
    icon: file
  - label: "Info"
    note: "Dashboard only."
    icon: browser
```

## Common mistakes

- Alerts on causes such as high CPU instead of user-visible symptoms.
- No `for` duration, so short spikes wake people up.
- Alerts with no owner and no runbook.

## Try it yourself

Write one alert for the error rate of a service, with a duration and a runbook link.
