---
title: 'Cloud-native and multi-cloud'
summary: 'Cloud native apps are built to use the cloud well: containers, stateless processes, configuration from the environment, automation and quick restarts.'
resources:
  - type: docs
    title: 'Cloud Native Computing Foundation'
    url: https://www.cncf.io/
  - type: docs
    title: 'Kubernetes overview'
    url: https://kubernetes.io/docs/concepts/overview/
---

## Built for the cloud

```javascript
Cloud native: apps built to run well in the cloud

Principles (12-factor ideas)
- Containers: package the app and its dependencies
- Stateless processes: state lives in a database or cache, so any copy can die
- Config from the environment, not hard-coded:   DATABASE_URL, API_KEY
- Logs to stdout: the platform collects them
- Disposable: fast start, graceful stop
- Scale OUT by running more copies
- Automation: CI/CD and infrastructure as code
- Health endpoints so the platform can restart broken copies

// Config from the environment
const db = connect(process.env.DATABASE_URL);
app.get('/healthz', (req, res) => res.send('ok'));           // liveness
process.on('SIGTERM', () => server.close(() => process.exit(0)));  // graceful stop

# Dockerfile
FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]

Typical stack: containers + Kubernetes + managed services + observability.
```

```figure
type: layers
caption: "Traits."
items:
  - label: "Containers"
    note: "Same everywhere."
    icon: box
  - label: "Stateless"
    note: "Any copy can die."
    icon: server
  - label: "Config from environment"
    note: "No secrets in code."
    icon: gear
  - label: "Automation"
    note: "CI/CD and IaC."
    icon: terminal
```

```figure
type: flow
caption: "Self-healing."
items:
  - label: "Copy crashes"
    note: "Health check fails."
    icon: warning
  - label: "Platform notices"
    note: "Within seconds."
    icon: gear
  - label: "New copy starts"
    note: "Fast start."
    icon: box
  - label: "Traffic resumes"
    note: "No human needed."
    icon: check
```

## Common mistakes

- Storing files or sessions on the local disk of one container.
- Hard-coding settings and secrets in the image.
- Slow startup and no graceful shutdown.

## Try it yourself

Write a Dockerfile for a small app that reads its port and database URL from environment variables.
