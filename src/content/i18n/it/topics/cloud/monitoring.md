---
title: "Monitoraggio e logging"
summary: 'Il monitoraggio cloud raccoglie metriche, log e trace, li mostra in dashboard e invia allarmi, così trovi e risolvi i problemi prima che se ne accorgano gli utenti.'
---

## Vedere, poi avvisare

```text
Cloud monitoring: know the state of your services before users tell you

Metrics   CPU %, memory, request count, 5xx errors, latency, queue depth (CloudWatch, Azure Monitor, Cloud Monitoring)
Logs      centralized, searchable, with retention
Traces    follow one request through services (X-Ray, Cloud Trace)
Alarms    metric crosses a threshold for N minutes -> notify

# Alarm: more than 2% of requests fail for 5 minutes (Terraform)
resource "aws_cloudwatch_metric_alarm" "errors" {
  alarm_name          = "api-5xx-high"
  namespace           = "AWS/ApplicationELB"
  metric_name         = "HTTPCode_Target_5XX_Count"
  statistic           = "Sum"
  period              = 60
  evaluation_periods  = 5
  threshold           = 20
  comparison_operator = "GreaterThanThreshold"
  alarm_actions       = [aws_sns_topic.oncall.arn]
}

Dashboard: one screen with the golden signals (traffic, errors, latency, saturation) per service.
Alerts: few and actionable, each with a runbook link; page only for user-visible problems.
Also monitor: costs, certificate expiry, backup success, security events (audit logs).
Synthetic checks: a script that logs in and buys something every 5 minutes from outside.
```

```figure
type: flow
caption: "Dal segnale all'azione."
items:
  - label: "Raccogli"
    note: "Metriche, log, trace."
    icon: database
  - label: "Dashboard"
    note: "Segnali chiave."
    icon: browser
  - label: "Allarme"
    note: "Soglia superata."
    icon: warning
  - label: "Notifica e agisci"
    note: "Reperibilità e runbook."
    icon: check
```

```figure
type: layers
caption: "Cosa osservare."
items:
  - label: "Traffico ed errori"
    note: "Richieste e 5xx."
    icon: cloud
  - label: "Latenza"
    note: "Percentili."
    icon: gear
  - label: "Saturazione"
    note: "CPU, memoria, code."
    icon: server
  - label: "Business e costi"
    note: "Ordini, spesa."
    icon: database
```

## Errori comuni

- Allarmi per ogni piccolo picco, così la gente smette di leggerli.
- Osservare i server ma non ciò che vivono gli utenti.
- Log senza retention o senza ricerca.

## Provalo tu stesso

Crea un allarme sul tasso di errori di un servizio e invia la notifica alla tua email.
