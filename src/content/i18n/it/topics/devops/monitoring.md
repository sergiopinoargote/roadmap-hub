---
title: "Monitoraggio e metriche"
summary: 'Il monitoraggio misura la salute dei sistemi nel tempo con metriche come latenza, traffico, errori e saturazione, mostrate in dashboard che alimentano gli allarmi.'
---

## Misura ciò che conta

```javascript
Monitoring: measure the health of systems over time

Metric types: Counter (only goes up: requests_total) | Gauge (up and down: memory_bytes) | Histogram (distribution: request_duration)

Four golden signals (per service)
Latency     time to answer (use p50, p95, p99)       Traffic     requests per second
Errors      failed requests / total                  Saturation  how full: CPU, memory, disk, queue

For hosts also the USE method: Utilization, Saturation, Errors. For services the RED method: Rate, Errors, Duration.

# Expose metrics from an app (Node, prom-client)
const duration = new client.Histogram({
  name: 'http_request_duration_seconds', help: 'Request time',
  labelNames: ['route', 'status'], buckets: [0.05, 0.1, 0.3, 0.8, 2]
});
app.use((req, res, next) => {
  const end = duration.startTimer();
  res.on('finish', () => end({ route: req.route?.path ?? 'unknown', status: res.statusCode }));
  next();
});
app.get('/metrics', async (req, res) => res.type('text').send(await client.register.metrics()));

# Prometheus scrapes /metrics every 15 s; Grafana draws; queries (PromQL):
sum(rate(http_requests_total[5m])) by (route)                                  # traffic
histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))  # p95 latency

Tips: keep label values low-cardinality (route, status; NOT user id or full URL), use percentiles not
averages, make dashboards by service with the golden signals first, add deploy markers,
monitor from outside too (synthetic checks), and also watch business metrics (orders per minute).
```

```figure
type: layers
caption: "Segnali chiave."
items:
  - label: "Latenza"
    note: "Quanto è veloce. Usa i percentili."
    icon: gear
  - label: "Traffico"
    note: "Richieste al secondo."
    icon: cloud
  - label: "Errori"
    note: "Quota di fallimenti."
    icon: warning
  - label: "Saturazione"
    note: "Quanto sono piene le risorse."
    icon: database
```

```figure
type: flow
caption: "Pipeline delle metriche."
items:
  - label: "L'app espone /metrics"
    note: "Contatori e istogrammi."
    icon: code
  - label: "Prometheus raccoglie"
    note: "Ogni 15 secondi."
    icon: database
  - label: "Grafana disegna"
    note: "Dashboard."
    icon: browser
  - label: "Scattano gli allarmi"
    note: "Sui sintomi."
    icon: warning
```

## Errori comuni

- Etichette con id utente o URL complete, che fanno esplodere il numero di serie.
- Medie che nascondono le richieste più lente.
- Dashboard piene di grafici e senza una vista chiara della salute.

## Provalo tu stesso

Esponi un istogramma della durata delle richieste in una piccola app e disegna il suo p95 in Grafana.
