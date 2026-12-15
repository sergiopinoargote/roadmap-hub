---
title: "Cloud-native y multicloud"
summary: 'Las apps cloud native se construyen para aprovechar bien la nube: contenedores, procesos sin estado, configuración desde el entorno, automatización y reinicios rápidos.'
---

## Hecha para la nube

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
caption: "Rasgos."
items:
  - label: "Contenedores"
    note: "Iguales en todas partes."
    icon: box
  - label: "Sin estado"
    note: "Cualquier copia puede caer."
    icon: server
  - label: "Config desde el entorno"
    note: "Sin secretos en el código."
    icon: gear
  - label: "Automatización"
    note: "CI/CD e IaC."
    icon: terminal
```

```figure
type: flow
caption: "Autorreparación."
items:
  - label: "Una copia se cae"
    note: "Falla el health check."
    icon: warning
  - label: "La plataforma lo nota"
    note: "En segundos."
    icon: gear
  - label: "Arranca una copia nueva"
    note: "Inicio rápido."
    icon: box
  - label: "El tráfico se reanuda"
    note: "Sin intervención humana."
    icon: check
```

## Errores comunes

- Guardar archivos o sesiones en el disco local de un contenedor.
- Escribir ajustes y secretos fijos en la imagen.
- Arranque lento y sin apagado ordenado.

## Pruébalo tú mismo

Escribe un Dockerfile para una app pequeña que lea su puerto y la URL de la base de datos desde variables de entorno.
