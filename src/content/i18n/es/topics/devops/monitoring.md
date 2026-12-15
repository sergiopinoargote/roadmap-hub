---
title: "Monitorización y métricas"
summary: 'El monitoreo mide la salud de tus sistemas en el tiempo con métricas como latencia, tráfico, errores y saturación, mostradas en paneles que alimentan tus alertas.'
---

## Mide lo que importa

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
caption: "Señales clave."
items:
  - label: "Latencia"
    note: "Qué tan rápido. Usa percentiles."
    icon: gear
  - label: "Tráfico"
    note: "Peticiones por segundo."
    icon: cloud
  - label: "Errores"
    note: "Proporción de fallos."
    icon: warning
  - label: "Saturación"
    note: "Qué tan llenos están los recursos."
    icon: database
```

```figure
type: flow
caption: "Pipeline de métricas."
items:
  - label: "La app expone /metrics"
    note: "Contadores e histogramas."
    icon: code
  - label: "Prometheus recoge"
    note: "Cada 15 segundos."
    icon: database
  - label: "Grafana dibuja"
    note: "Paneles."
    icon: browser
  - label: "Saltan las alertas"
    note: "Por síntomas."
    icon: warning
```

## Errores comunes

- Etiquetas con ids de usuario o URL completas, que disparan el número de series.
- Promedios que ocultan las peticiones más lentas.
- Paneles llenos de gráficos y sin una vista clara de salud.

## Pruébalo tú mismo

Expón un histograma de duración de peticiones en una app pequeña y dibuja su p95 en Grafana.
