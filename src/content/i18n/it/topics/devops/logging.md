---
title: "Logging"
summary: 'I log registrano ciò che ha fatto il tuo sistema. Scrivi JSON strutturato su stdout con un ID di trace, non registrare mai segreti e invia i log a un archivio centrale ricercabile.'
---

## Log in cui puoi cercare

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
caption: "Pipeline dei log."
items:
  - label: "L'app scrive JSON"
    note: "Su stdout."
    icon: code
  - label: "L'agent raccoglie"
    note: "Fluent Bit o OTel."
    icon: gear
  - label: "Archivio centrale"
    note: "Loki, Elasticsearch."
    icon: database
  - label: "Cerca e avvisa"
    note: "Dashboard."
    icon: browser
```

```figure
type: layers
caption: "Buon logging."
items:
  - label: "Struttura"
    note: "Campi JSON."
    icon: file
  - label: "ID di trace"
    note: "Segui una richiesta."
    icon: globe
  - label: "Redazione"
    note: "Niente segreti né dati personali."
    icon: lock
  - label: "Retention"
    note: "Archiviazione calda e fredda."
    icon: database
```

## Errori comuni

- Log di testo semplice che non si possono filtrare.
- Registrare token, password o dati personali completi.
- Registrare tutto a livello debug in produzione.

## Provalo tu stesso

Passa una piccola app a log JSON con un ID richiesta e cerca una richiesta.
