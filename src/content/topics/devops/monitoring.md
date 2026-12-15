---
title: 'Monitoring and metrics'
summary: 'Monitoring measures the health of your systems over time with metrics such as latency, traffic, errors and saturation, shown on dashboards that feed your alerts.'
resources:
  - type: docs
    title: 'Prometheus overview'
    url: https://prometheus.io/docs/introduction/overview/
  - type: docs
    title: 'Grafana documentation'
    url: https://grafana.com/docs/
---

## Measure what matters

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
caption: "Golden signals."
items:
  - label: "Latency"
    note: "How fast. Use percentiles."
    icon: gear
  - label: "Traffic"
    note: "Requests per second."
    icon: cloud
  - label: "Errors"
    note: "Share of failures."
    icon: warning
  - label: "Saturation"
    note: "How full the resources are."
    icon: database
```

```figure
type: flow
caption: "Metrics pipeline."
items:
  - label: "App exposes /metrics"
    note: "Counters and histograms."
    icon: code
  - label: "Prometheus scrapes"
    note: "Every 15 seconds."
    icon: database
  - label: "Grafana draws"
    note: "Dashboards."
    icon: browser
  - label: "Alerts fire"
    note: "On symptoms."
    icon: warning
```

## Common mistakes

- Labels with user ids or full URLs, which explode the number of series.
- Averages that hide the slowest requests.
- Dashboards full of charts and no clear health view.

## Try it yourself

Expose a request duration histogram in a small app and draw its p95 in Grafana.
