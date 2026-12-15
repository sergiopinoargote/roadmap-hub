---
title: 'Monitoring and logging'
summary: 'Cloud monitoring collects metrics, logs and traces, shows them on dashboards and sends alerts, so you find and fix problems before users notice.'
resources:
  - type: docs
    title: 'OpenTelemetry'
    url: https://opentelemetry.io/docs/
  - type: docs
    title: 'Prometheus overview'
    url: https://prometheus.io/docs/introduction/overview/
---

## See, then alert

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
caption: "From signal to action."
items:
  - label: "Collect"
    note: "Metrics, logs, traces."
    icon: database
  - label: "Dashboard"
    note: "Golden signals."
    icon: browser
  - label: "Alarm"
    note: "Threshold crossed."
    icon: warning
  - label: "Notify and act"
    note: "On-call and runbook."
    icon: check
```

```figure
type: layers
caption: "What to watch."
items:
  - label: "Traffic and errors"
    note: "Requests and 5xx."
    icon: cloud
  - label: "Latency"
    note: "Percentiles."
    icon: gear
  - label: "Saturation"
    note: "CPU, memory, queues."
    icon: server
  - label: "Business and cost"
    note: "Orders, spend."
    icon: database
```

## Common mistakes

- Alerts on every small spike, so people stop reading them.
- Watching servers but not what users actually experience.
- Logs with no retention or no search.

## Try it yourself

Create one alarm on the error rate of a service and send the notification to your email.
