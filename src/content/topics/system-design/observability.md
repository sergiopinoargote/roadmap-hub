---
title: 'Observability'
summary: 'Observability lets you understand what a running system is doing using logs, metrics and traces, so you can find problems before users report them.'
resources:
  - type: docs
    title: 'OpenTelemetry'
    url: https://opentelemetry.io/docs/
  - type: docs
    title: 'Google SRE book'
    url: https://sre.google/sre-book/table-of-contents/
---

## Logs, metrics, traces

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
caption: "Three signals."
items:
  - label: "Logs"
    note: "What happened, in detail."
    icon: file
  - label: "Metrics"
    note: "Numbers over time."
    icon: database
  - label: "Traces"
    note: "One request across services."
    icon: globe
```

```figure
type: flow
caption: "Investigating a problem."
items:
  - label: "Alert fires"
    note: "Error rate is high."
    icon: warning
  - label: "Metrics"
    note: "Which service, since when."
    icon: database
  - label: "Traces"
    note: "Which step is slow."
    icon: globe
  - label: "Logs"
    note: "The exact error."
    icon: file
```

## Common mistakes

- Plain text logs with no structure or trace ID.
- Averages instead of percentiles.
- Alerts on everything, so people ignore them all.

## Try it yourself

Add a request ID to every log line of a small app and follow one request through the logs.
