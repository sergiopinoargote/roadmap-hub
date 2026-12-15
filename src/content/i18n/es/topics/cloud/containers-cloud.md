---
title: "Contenedores en la nube"
summary: 'Un contenedor empaqueta una app con sus dependencias para que funcione igual en todas partes. En la nube guardas las imágenes en un registro y las ejecutas en un servicio gestionado.'
---

## Empaqueta una vez, ejecuta en cualquier lugar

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
caption: "Del código a la ejecución."
items:
  - label: "Dockerfile"
    note: "Describe la imagen."
    icon: file
  - label: "Construye la imagen"
    note: "Con etiqueta de versión."
    icon: box
  - label: "Súbela al registro"
    note: "Guardada con seguridad."
    icon: cloud
  - label: "Ejecuta en un servicio"
    note: "Fargate, Cloud Run, Kubernetes."
    icon: server
```

```figure
type: layers
caption: "Dónde ejecutar."
items:
  - label: "Contenedores serverless"
    note: "Sin servidores que gestionar."
    icon: cloud
  - label: "Kubernetes gestionado"
    note: "Muchos servicios, más control."
    icon: gear
  - label: "VM con Docker"
    note: "Simple, tú la gestionas."
    icon: server
```

## Errores comunes

- Usar la etiqueta `latest`, y los despliegues no son repetibles.
- Meter secretos o archivos grandes en la imagen.
- Ejecutar como root y sin límites de recursos.

## Pruébalo tú mismo

Construye la imagen de una app pequeña, súbela a un registro y ejecútala en un servicio de contenedores serverless.
