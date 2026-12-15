---
title: 'Containers and Docker'
summary: 'Docker packages an app with its dependencies into an image that runs the same on any machine. Learn the Dockerfile, build, run and compose.'
resources:
  - type: docs
    title: 'Docker get started'
    url: https://docs.docker.com/get-started/
  - type: docs
    title: 'Twelve-factor app'
    url: https://12factor.net/
---

## Build once, run anywhere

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
caption: "From file to container."
items:
  - label: "Dockerfile"
    note: "Recipe."
    icon: file
  - label: "docker build"
    note: "Creates an image."
    icon: box
  - label: "Registry"
    note: "Stores images."
    icon: cloud
  - label: "docker run"
    note: "Starts a container."
    icon: server
```

```figure
type: layers
caption: "Good images."
items:
  - label: "Small base"
    note: "Fewer files, fewer bugs."
    icon: box
  - label: "Multi-stage build"
    note: "Leave build tools behind."
    icon: gear
  - label: "Non-root user"
    note: "Safer."
    icon: lock
  - label: "Pinned versions"
    note: "Repeatable."
    icon: check
```

## Common mistakes

- Storing data inside the container, which is lost on removal.
- Running as root and baking secrets into the image.
- A Dockerfile that copies everything first, so every build reinstalls dependencies.

## Try it yourself

Write a Dockerfile for a small app, run it, then add a compose file with a database.
