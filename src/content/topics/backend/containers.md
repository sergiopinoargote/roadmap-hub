---
title: 'Docker and containers'
summary: 'A container packs your app with everything it needs, so it runs the same on your laptop and on a server.'
resources:
  - type: docs
    title: 'Docker get started'
    url: https://docs.docker.com/get-started/
  - type: docs
    title: 'Twelve-factor app'
    url: https://12factor.net/
---

## Works on my machine, everywhere

A container image holds your code, runtime and libraries. Docker runs it as an isolated process. Anyone with the image gets the same result.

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
caption: "From code to a running container."
items:
  - label: "Dockerfile"
    note: "Recipe."
    icon: file
  - label: "docker build"
    note: "Makes an image."
    icon: gear
  - label: "Image"
    note: "Read-only package."
    icon: box
  - label: "docker run"
    note: "A running container."
    icon: check
```

```figure
type: compare
caption: "Container or virtual machine?"
columns:
  - title: "Container"
    items:
      - "Shares the host kernel"
      - "Starts in seconds"
      - "Light, many per server"
  - title: "Virtual machine"
    items:
      - "Full guest system"
      - "Starts in minutes"
      - "Heavier, stronger isolation"
```

## Common mistakes

- Putting secrets inside the image. Pass them when the container runs.
- Running as root.
- Huge images. Use small base images and a `.dockerignore`.

## Try it yourself

Write a Dockerfile for a small web server, build it, run it on port 3000, and open it in the browser.
