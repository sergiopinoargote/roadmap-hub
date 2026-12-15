---
title: "Container e Docker"
summary: 'Docker impacchetta un''app con le sue dipendenze in un''immagine che gira uguale su qualsiasi macchina. Impara Dockerfile, build, run e compose.'
---

## Costruisci una volta, esegui ovunque

```yaml
Docker: package an app and everything it needs into a container

Image = recipe result (read-only layers).  Container = running instance. Registry = image storage.

# Dockerfile (Node.js, multi-stage = small final image)
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node                      # do not run as root
EXPOSE 3000
HEALTHCHECK CMD node -e "fetch('http://localhost:3000/health').then(r=>process.exit(r.ok?0:1))"
CMD ["node", "dist/server.js"]

# .dockerignore:  node_modules  .git  .env  *.log

docker build -t shop:1.0 .
docker run -d --name shop -p 8080:3000 -e DATABASE_URL=... shop:1.0
docker ps; docker logs -f shop; docker exec -it shop sh; docker stop shop

# docker-compose.yml: app + database for local development
services:
  app:
    build: .
    ports: ["8080:3000"]
    environment: { DATABASE_URL: postgres://app:secret@db:5432/shop }
    depends_on: [db]
  db:
    image: postgres:16
    environment: { POSTGRES_PASSWORD: secret }
    volumes: [dbdata:/var/lib/postgresql/data]      # data survives container removal
volumes: { dbdata: {} }

Order COPY so rarely-changing layers (dependencies) come first: faster builds via cache.
Containers are disposable: keep state in volumes or external services. Pin image versions.
```

```figure
type: flow
caption: "Dal file al container."
items:
  - label: "Dockerfile"
    note: "Ricetta."
    icon: file
  - label: "docker build"
    note: "Crea un'immagine."
    icon: box
  - label: "Registry"
    note: "Conserva le immagini."
    icon: cloud
  - label: "docker run"
    note: "Avvia un container."
    icon: server
```

```figure
type: layers
caption: "Buone immagini."
items:
  - label: "Base piccola"
    note: "Meno file, meno bug."
    icon: box
  - label: "Build multi-stage"
    note: "Lascia indietro gli strumenti di build."
    icon: gear
  - label: "Utente non root"
    note: "Più sicuro."
    icon: lock
  - label: "Versioni fisse"
    note: "Ripetibile."
    icon: check
```

## Errori comuni

- Salvare dati dentro il container, che si perdono alla rimozione.
- Eseguire come root e inserire segreti nell'immagine.
- Un Dockerfile che copia tutto per primo, così ogni build reinstalla le dipendenze.

## Provalo tu stesso

Scrivi un Dockerfile per una piccola app, eseguilo e poi aggiungi un file compose con un database.
