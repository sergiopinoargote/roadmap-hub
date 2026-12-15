---
title: "Registros"
summary: 'Los logs registran lo que hizo tu sistema. Escribe JSON estructurado en stdout con un ID de traza, nunca registres secretos y envía los logs a un almacén central con búsqueda.'
---

## Logs en los que puedes buscar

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
caption: "Pipeline de logs."
items:
  - label: "La app escribe JSON"
    note: "En stdout."
    icon: code
  - label: "El agente recoge"
    note: "Fluent Bit u OTel."
    icon: gear
  - label: "Almacén central"
    note: "Loki, Elasticsearch."
    icon: database
  - label: "Busca y alerta"
    note: "Paneles."
    icon: browser
```

```figure
type: layers
caption: "Buen logging."
items:
  - label: "Estructura"
    note: "Campos JSON."
    icon: file
  - label: "ID de traza"
    note: "Sigue una petición."
    icon: globe
  - label: "Redacción"
    note: "Sin secretos ni datos personales."
    icon: lock
  - label: "Retención"
    note: "Almacenamiento caliente y frío."
    icon: database
```

## Errores comunes

- Logs de texto plano que no se pueden filtrar.
- Registrar tokens, contraseñas o datos personales completos.
- Registrar todo en nivel debug en producción.

## Pruébalo tú mismo

Cambia una app pequeña a logs JSON con un ID de petición y busca una petición.
