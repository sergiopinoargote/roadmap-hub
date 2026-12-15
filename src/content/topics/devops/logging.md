---
title: 'Logging'
summary: 'Logs record what your system did. Write structured JSON to stdout with a trace ID, never log secrets, and ship logs to a central searchable store.'
resources:
  - type: docs
    title: 'OpenTelemetry logs'
    url: https://opentelemetry.io/docs/concepts/signals/logs/
  - type: docs
    title: 'OpenTelemetry'
    url: https://opentelemetry.io/docs/
---

## Logs you can search

```javascript
Logging: record what happened, so you can answer "why?"

Levels: DEBUG (details, off in prod) | INFO (normal events) | WARN (odd but handled) | ERROR (a request failed) | FATAL

Structured logs (JSON) are searchable; plain text is not
BAD:  "User 42 failed to pay 19.99"
GOOD: {"ts":"2026-02-14T10:42:11Z","level":"error","service":"payments","traceId":"ab12","userId":42,
       "amount":19.99,"event":"payment_failed","reason":"card_declined"}

// Node (pino)
const log = pino({ level: process.env.LOG_LEVEL ?? 'info', redact: ['req.headers.authorization', 'password'] });
log.info({ orderId, ms }, 'order created');
log.error({ err, orderId }, 'payment failed');

Rules
- Log to stdout/stderr; the platform collects them (do not manage log files in containers)
- Include a request/trace ID so one request can be followed across services
- NEVER log passwords, tokens, card numbers or full personal data (redact)
- Log events and decisions, not every line of code; avoid logging in hot loops
- One event per line; use UTC timestamps

Pipeline: app -> agent (Fluent Bit / Vector / OTel collector) -> store (Loki, Elasticsearch, CloudWatch)
          -> search and dashboards (Grafana, Kibana) -> alerts from log patterns
Retention: hot 7-30 days (fast search), cold in cheap storage (compliance); set limits to control cost.

# Find all errors for one request
{service="payments"} |= "ab12" | json | level="error"      (Loki query)
```

```figure
type: flow
caption: "Log pipeline."
items:
  - label: "App writes JSON"
    note: "To stdout."
    icon: code
  - label: "Agent collects"
    note: "Fluent Bit or OTel."
    icon: gear
  - label: "Central store"
    note: "Loki, Elasticsearch."
    icon: database
  - label: "Search and alert"
    note: "Dashboards."
    icon: browser
```

```figure
type: layers
caption: "Good logging."
items:
  - label: "Structure"
    note: "JSON fields."
    icon: file
  - label: "Trace ID"
    note: "Follow one request."
    icon: globe
  - label: "Redaction"
    note: "No secrets or personal data."
    icon: lock
  - label: "Retention"
    note: "Hot and cold storage."
    icon: database
```

## Common mistakes

- Plain text logs that cannot be filtered.
- Logging tokens, passwords or full personal data.
- Logging everything at debug level in production.

## Try it yourself

Switch a small app to JSON logs with a request ID and search for one request.
