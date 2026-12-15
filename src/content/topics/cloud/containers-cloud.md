---
title: 'Containers in the cloud'
summary: 'A container packages an app with its dependencies so it runs the same everywhere. In the cloud you store images in a registry and run them on a managed service.'
resources:
  - type: docs
    title: 'Cloud Run'
    url: https://cloud.google.com/run/docs/overview/what-is-cloud-run
  - type: docs
    title: 'Docker get started'
    url: https://docs.docker.com/get-started/
---

## Package once, run anywhere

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
caption: "From code to running."
items:
  - label: "Dockerfile"
    note: "Describes the image."
    icon: file
  - label: "Build image"
    note: "Version tag."
    icon: box
  - label: "Push to registry"
    note: "Stored safely."
    icon: cloud
  - label: "Run on a service"
    note: "Fargate, Cloud Run, Kubernetes."
    icon: server
```

```figure
type: layers
caption: "Where to run."
items:
  - label: "Serverless containers"
    note: "No servers to manage."
    icon: cloud
  - label: "Managed Kubernetes"
    note: "Many services, more control."
    icon: gear
  - label: "VMs with Docker"
    note: "Simple, you manage it."
    icon: server
```

## Common mistakes

- Using the `latest` tag, so deploys are not repeatable.
- Baking secrets or large files into the image.
- Running as root with no resource limits.

## Try it yourself

Build an image of a small app, push it to a registry and run it on a serverless container service.
