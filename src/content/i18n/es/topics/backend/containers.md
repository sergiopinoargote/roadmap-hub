---
title: "Docker y contenedores"
summary: 'Un contenedor empaqueta tu app con todo lo que necesita, para que funcione igual en tu portátil y en un servidor.'
---

## Funciona en mi máquina, y en todas

Una imagen de contenedor contiene tu código, el runtime y las librerías. Docker la ejecuta como un proceso aislado. Cualquiera con la imagen obtiene el mismo resultado.

```dockerfile
# Dockerfile
FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev          # this layer is cached until package files change

COPY . .
USER node                       # do not run as root
EXPOSE 3000
CMD ["node", "server.js"]

# Build and run
# docker build -t my-api .
# docker run -p 3000:3000 --env-file .env my-api
```

```figure
type: flow
caption: "Del código a un contenedor en marcha."
items:
  - label: "Dockerfile"
    note: "La receta."
    icon: file
  - label: "docker build"
    note: "Crea una imagen."
    icon: gear
  - label: "Imagen"
    note: "Paquete de solo lectura."
    icon: box
  - label: "docker run"
    note: "Un contenedor en ejecución."
    icon: check
```

```figure
type: compare
caption: "¿Contenedor o máquina virtual?"
columns:
  - title: "Contenedor"
    items:
      - "Comparte el kernel del host"
      - "Arranca en segundos"
      - "Ligero, muchos por servidor"
  - title: "Máquina virtual"
    items:
      - "Sistema invitado completo"
      - "Arranca en minutos"
      - "Más pesada, aislamiento más fuerte"
```

## Errores comunes

- Poner secretos dentro de la imagen. Pásalos cuando se ejecuta el contenedor.
- Ejecutar como root.
- Imágenes enormes. Usa imágenes base pequeñas y un `.dockerignore`.

## Pruébalo tú mismo

Escribe un Dockerfile para un servidor web pequeño, constrúyelo, ejecútalo en el puerto 3000 y ábrelo en el navegador.
