---
title: "Observabilidad"
summary: 'La observabilidad te permite entender qué hace un sistema en ejecución mediante logs, métricas y trazas, para hallar problemas antes de que los reporten los usuarios.'
---

## Logs, métricas, trazas

```text
Observability: understand what is happening inside from the outside. Three signals.

1. LOGS     events with details          {"level":"error","orderId":42,"msg":"payment declined","traceId":"ab12"}
2. METRICS  numbers over time            requests/s, error rate %, latency p50/p95/p99, CPU
3. TRACES   one request across services  gateway -> orders (40 ms) -> payments (900 ms) <- slow!

// Structured log + metric (Node)
logger.info({ orderId, userId, durationMs }, 'order created');
httpDuration.observe({ route: '/orders', status: 201 }, seconds);

What to watch (Golden signals): Latency, Traffic, Errors, Saturation
Alerts: page a human only for symptoms users feel (error rate > 2% for 5 min),
        not for every CPU blip. Every alert links to a runbook.

Tools: OpenTelemetry (collect), Prometheus + Grafana (metrics), Loki/ELK (logs), Jaeger/Tempo (traces)
Use percentiles, not averages: the average hides the slowest 1% of users.
Add a correlation / trace ID to every log line so you can follow one request.
```

```figure
type: layers
caption: "Tres señales."
items:
  - label: "Logs"
    note: "Qué pasó, con detalle."
    icon: file
  - label: "Métricas"
    note: "Números en el tiempo."
    icon: database
  - label: "Trazas"
    note: "Una petición entre servicios."
    icon: globe
```

```figure
type: flow
caption: "Investigar un problema."
items:
  - label: "Salta la alerta"
    note: "La tasa de errores es alta."
    icon: warning
  - label: "Métricas"
    note: "Qué servicio y desde cuándo."
    icon: database
  - label: "Trazas"
    note: "Qué paso es lento."
    icon: globe
  - label: "Logs"
    note: "El error exacto."
    icon: file
```

## Errores comunes

- Logs de texto plano sin estructura ni ID de traza.
- Promedios en vez de percentiles.
- Alertas para todo, y la gente las ignora todas.

## Pruébalo tú mismo

Añade un ID de petición a cada línea de log de una app pequeña y sigue una petición por los logs.
