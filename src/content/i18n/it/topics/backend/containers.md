---
title: "Docker e container"
summary: 'Un container impacchetta la tua app con tutto ciò che serve, così gira allo stesso modo sul tuo portatile e su un server.'
---

## Funziona sul mio computer, e ovunque

Un'immagine di container contiene il tuo codice, il runtime e le librerie. Docker la esegue come un processo isolato. Chiunque abbia l'immagine ottiene lo stesso risultato.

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
caption: "Dal codice a un container in esecuzione."
items:
  - label: "Dockerfile"
    note: "La ricetta."
    icon: file
  - label: "docker build"
    note: "Crea un'immagine."
    icon: gear
  - label: "Immagine"
    note: "Pacchetto di sola lettura."
    icon: box
  - label: "docker run"
    note: "Un container in esecuzione."
    icon: check
```

```figure
type: compare
caption: "Container o macchina virtuale?"
columns:
  - title: "Container"
    items:
      - "Condivide il kernel dell'host"
      - "Parte in secondi"
      - "Leggero, molti per server"
  - title: "Macchina virtuale"
    items:
      - "Sistema ospite completo"
      - "Parte in minuti"
      - "Più pesante, isolamento più forte"
```

## Errori comuni

- Mettere segreti dentro l'immagine. Passali quando il container viene eseguito.
- Eseguire come root.
- Immagini enormi. Usa immagini base piccole e un `.dockerignore`.

## Provalo tu stesso

Scrivi un Dockerfile per un piccolo server web, costruiscilo, eseguilo sulla porta 3000 e aprilo nel browser.
