---
title: "Container nel cloud"
summary: 'Un container impacchetta un''app con le sue dipendenze perché giri uguale ovunque. Nel cloud salvi le immagini in un registry e le esegui su un servizio gestito.'
---

## Impacchetta una volta, esegui ovunque

```yaml
Containers in the cloud: build once, run anywhere

Image   = read-only package (app + libraries)      built from a Dockerfile
Container = a running instance of an image
Registry  = storage for images (Docker Hub, ECR, GCR, ACR)

docker build -t myapp:1.0 .
docker run -p 3000:3000 -e DATABASE_URL=... myapp:1.0
docker tag myapp:1.0 123456789.dkr.ecr.eu-west-1.amazonaws.com/myapp:1.0
docker push 123456789.dkr.ecr.eu-west-1.amazonaws.com/myapp:1.0

Where to run containers on the cloud
- Serverless containers (AWS Fargate, Cloud Run, Azure Container Apps): no servers to manage
- Managed Kubernetes (EKS, GKE, AKS): many services, full control, more complexity
- Plain VMs with Docker: simple, you manage the machine

# Kubernetes snippet: keep 3 copies running
apiVersion: apps/v1
kind: Deployment
metadata: { name: myapp }
spec:
  replicas: 3
  selector: { matchLabels: { app: myapp } }
  template:
    metadata: { labels: { app: myapp } }
    spec:
      containers:
        - name: myapp
          image: registry.example.com/myapp:1.0
          resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { memory: 256Mi } }

Tips: small base images, pin versions (not :latest), scan images, never bake secrets in.
```

```figure
type: flow
caption: "Dal codice all'esecuzione."
items:
  - label: "Dockerfile"
    note: "Descrive l'immagine."
    icon: file
  - label: "Costruisci l'immagine"
    note: "Con tag di versione."
    icon: box
  - label: "Pubblica nel registry"
    note: "Conservata al sicuro."
    icon: cloud
  - label: "Esegui su un servizio"
    note: "Fargate, Cloud Run, Kubernetes."
    icon: server
```

```figure
type: layers
caption: "Dove eseguire."
items:
  - label: "Container serverless"
    note: "Nessun server da gestire."
    icon: cloud
  - label: "Kubernetes gestito"
    note: "Molti servizi, più controllo."
    icon: gear
  - label: "VM con Docker"
    note: "Semplice, la gestisci tu."
    icon: server
```

## Errori comuni

- Usare il tag `latest`, così i rilasci non sono ripetibili.
- Mettere segreti o file grandi nell'immagine.
- Eseguire come root e senza limiti di risorse.

## Provalo tu stesso

Costruisci l'immagine di una piccola app, pubblicala in un registry ed eseguila su un servizio di container serverless.
