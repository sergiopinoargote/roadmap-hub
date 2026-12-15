---
title: 'Logging and monitoring'
summary: 'Observability lets you understand what your running system is doing, using logs, metrics and traces.'
resources:
  - type: docs
    title: 'OpenTelemetry'
    url: https://opentelemetry.io/docs/
  - type: docs
    title: 'Prometheus overview'
    url: https://prometheus.io/docs/introduction/overview/
---

## See inside a running system

When something breaks at 3 a.m., you need evidence. Good systems send out three kinds of signals.

```figure
type: layers
caption: "The three pillars."
items:
  - label: "Logs"
    note: "What happened, event by event."
    icon: file
  - label: "Metrics"
    note: "Numbers over time: errors, latency."
    icon: gear
  - label: "Traces"
    note: "The path of one request across services."
    icon: globe
```

```js
// Structured logs: one JSON object per line, easy to search
logger.info({ event: 'order.created', orderId: 'o-1001', userId: 7, ms: 42 });
logger.error({ event: 'payment.failed', orderId: 'o-1001', err: error.message });

// A metric: a number over time
httpRequestDuration.observe({ route: '/orders', status: 201 }, 0.042);

// A trace id passed along every service
// x-request-id: 8f1c2d... appears in all logs of one request
```

```figure
type: flow
caption: "From alert to cause."
items:
  - label: "Alert"
    note: "Error rate is high."
    icon: warning
  - label: "Metrics"
    note: "Which route, since when."
    icon: gear
  - label: "Trace"
    note: "Which service is slow."
    icon: globe
  - label: "Logs"
    note: "The exact error."
    icon: check
```

## Common mistakes

- Plain text logs that are hard to search. Use structured JSON.
- Logging secrets, passwords or personal data.
- Alerts on everything, so people ignore them. Alert on what hurts users.

## Try it yourself

Add a request id to every log line of a small API, then trigger an error and find all log lines of that one request.
