---
title: "Osservabilità"
summary: 'L''osservabilità ti permette di capire cosa fa un sistema in esecuzione tramite log, metriche e trace, per trovare i problemi prima che li segnalino gli utenti.'
---

## Log, metriche, trace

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
caption: "Tre segnali."
items:
  - label: "Log"
    note: "Cosa è successo, in dettaglio."
    icon: file
  - label: "Metriche"
    note: "Numeri nel tempo."
    icon: database
  - label: "Trace"
    note: "Una richiesta tra servizi."
    icon: globe
```

```figure
type: flow
caption: "Indagare un problema."
items:
  - label: "Scatta l'allarme"
    note: "Il tasso di errori è alto."
    icon: warning
  - label: "Metriche"
    note: "Quale servizio e da quando."
    icon: database
  - label: "Trace"
    note: "Quale passaggio è lento."
    icon: globe
  - label: "Log"
    note: "L'errore esatto."
    icon: file
```

## Errori comuni

- Log di testo semplice senza struttura né ID di trace.
- Medie invece di percentili.
- Allarmi per tutto, così la gente li ignora tutti.

## Provalo tu stesso

Aggiungi un ID richiesta a ogni riga di log di una piccola app e segui una richiesta nei log.
