---
title: "Contenedores y Docker"
summary: 'Docker empaqueta una app con sus dependencias en una imagen que funciona igual en cualquier máquina. Aprende el Dockerfile, build, run y compose.'
---

## Construye una vez, ejecuta en cualquier parte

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
caption: "Del archivo al contenedor."
items:
  - label: "Dockerfile"
    note: "Receta."
    icon: file
  - label: "docker build"
    note: "Crea una imagen."
    icon: box
  - label: "Registro"
    note: "Guarda imágenes."
    icon: cloud
  - label: "docker run"
    note: "Inicia un contenedor."
    icon: server
```

```figure
type: layers
caption: "Buenas imágenes."
items:
  - label: "Base pequeña"
    note: "Menos archivos, menos fallos."
    icon: box
  - label: "Build multi-etapa"
    note: "Deja atrás las herramientas."
    icon: gear
  - label: "Usuario no root"
    note: "Más seguro."
    icon: lock
  - label: "Versiones fijas"
    note: "Repetible."
    icon: check
```

## Errores comunes

- Guardar datos dentro del contenedor, que se pierden al eliminarlo.
- Ejecutar como root y meter secretos en la imagen.
- Un Dockerfile que copia todo primero, y cada build reinstala las dependencias.

## Pruébalo tú mismo

Escribe un Dockerfile para una app pequeña, ejecútalo y luego añade un archivo compose con una base de datos.
