---
title: "Monitorización y registros"
summary: 'El monitoreo en la nube recoge métricas, logs y trazas, los muestra en paneles y envía alertas, para que encuentres y arregles problemas antes de que los noten los usuarios.'
---

## Ver, luego alertar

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
caption: "De la señal a la acción."
items:
  - label: "Recoge"
    note: "Métricas, logs, trazas."
    icon: database
  - label: "Panel"
    note: "Señales clave."
    icon: browser
  - label: "Alarma"
    note: "Se cruza el umbral."
    icon: warning
  - label: "Notifica y actúa"
    note: "Guardia y runbook."
    icon: check
```

```figure
type: layers
caption: "Qué vigilar."
items:
  - label: "Tráfico y errores"
    note: "Peticiones y 5xx."
    icon: cloud
  - label: "Latencia"
    note: "Percentiles."
    icon: gear
  - label: "Saturación"
    note: "CPU, memoria, colas."
    icon: server
  - label: "Negocio y costo"
    note: "Pedidos, gasto."
    icon: database
```

## Errores comunes

- Alertas por cada pequeño pico, y la gente deja de leerlas.
- Vigilar servidores pero no lo que experimentan los usuarios.
- Logs sin retención o sin búsqueda.

## Pruébalo tú mismo

Crea una alarma sobre la tasa de errores de un servicio y envía la notificación a tu correo.
