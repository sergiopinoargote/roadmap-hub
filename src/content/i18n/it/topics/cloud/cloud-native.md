---
title: "Cloud-native e multi-cloud"
summary: 'Le app cloud native sono costruite per sfruttare bene il cloud: container, processi senza stato, configurazione dall''ambiente, automazione e riavvii rapidi.'
---

## Nate per il cloud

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
caption: "Tratti."
items:
  - label: "Container"
    note: "Uguali ovunque."
    icon: box
  - label: "Senza stato"
    note: "Qualsiasi copia può cadere."
    icon: server
  - label: "Config dall'ambiente"
    note: "Niente segreti nel codice."
    icon: gear
  - label: "Automazione"
    note: "CI/CD e IaC."
    icon: terminal
```

```figure
type: flow
caption: "Autoriparazione."
items:
  - label: "Una copia crasha"
    note: "L'health check fallisce."
    icon: warning
  - label: "La piattaforma se ne accorge"
    note: "In pochi secondi."
    icon: gear
  - label: "Parte una nuova copia"
    note: "Avvio rapido."
    icon: box
  - label: "Il traffico riprende"
    note: "Senza intervento umano."
    icon: check
```

## Errori comuni

- Salvare file o sessioni sul disco locale di un container.
- Scrivere impostazioni e segreti fissi nell'immagine.
- Avvio lento e nessuno spegnimento ordinato.

## Provalo tu stesso

Scrivi un Dockerfile per una piccola app che legge porta e URL del database da variabili d'ambiente.
