---
title: "Kubernetes"
summary: 'Kubernetes ejecuta contenedores en muchas máquinas. Declaras el estado que quieres, como tres copias, y él lo mantiene: reinicia, escala, actualiza y enruta el tráfico.'
---

## Decláralo, Kubernetes lo mantiene

```yaml
Kubernetes (K8s): runs and manages containers across many machines

Cluster = control plane (the brain) + worker nodes (run your containers)
Pod        smallest unit: one or more containers sharing network and storage
Deployment keeps N identical pods running, does rolling updates and rollbacks
Service    stable name and IP in front of changing pods (load balances)
Ingress    HTTP routing from the internet to Services (host and path rules, TLS)
ConfigMap / Secret   configuration and sensitive values, injected as env vars or files
Namespace  a virtual cluster for teams or environments

# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: shop }
spec:
  replicas: 3
  strategy: { type: RollingUpdate, rollingUpdate: { maxUnavailable: 0, maxSurge: 1 } }
  selector: { matchLabels: { app: shop } }
  template:
    metadata: { labels: { app: shop } }
    spec:
      containers:
        - name: shop
          image: registry.example.com/shop:1.4.2
          ports: [{ containerPort: 3000 }]
          envFrom: [{ secretRef: { name: shop-secrets } }]
          resources: { requests: { cpu: 100m, memory: 128Mi }, limits: { memory: 256Mi } }
          readinessProbe: { httpGet: { path: /ready, port: 3000 } }     # receive traffic only when ready
          livenessProbe:  { httpGet: { path: /health, port: 3000 } }    # restart if stuck
---
apiVersion: v1
kind: Service
metadata: { name: shop }
spec: { selector: { app: shop }, ports: [{ port: 80, targetPort: 3000 }] }

kubectl apply -f deployment.yaml
kubectl get pods -o wide            kubectl describe pod shop-abc      kubectl logs -f shop-abc
kubectl rollout status deploy/shop  kubectl rollout undo deploy/shop   kubectl scale deploy/shop --replicas=5
kubectl port-forward svc/shop 8080:80
Self-healing: a pod dies -> a new one starts. Autoscaling: HPA adds pods under CPU load.
```

```figure
type: layers
caption: "Objetos principales."
items:
  - label: "Pod"
    note: "Ejecuta los contenedores."
    icon: box
  - label: "Deployment"
    note: "Mantiene N pods, actualizaciones graduales."
    icon: gear
  - label: "Service"
    note: "Dirección estable, balanceo."
    icon: globe
  - label: "Ingress"
    note: "Enrutamiento HTTP desde fuera."
    icon: cloud
  - label: "ConfigMap y Secret"
    note: "Ajustes y secretos."
    icon: lock
```

```figure
type: flow
caption: "Autorreparación."
items:
  - label: "Un pod falla"
    note: "La sonda falla."
    icon: warning
  - label: "El controlador lo nota"
    note: "Deseado 3, actual 2."
    icon: gear
  - label: "Arranca un pod nuevo"
    note: "Se programa en un nodo."
    icon: box
  - label: "El Service enruta a él"
    note: "Cuando está listo."
    icon: check
```

## Errores comunes

- Sin requests ni limits de recursos, y un pod deja sin recursos a los demás.
- Sin readiness probe, y el tráfico llega a un pod que no está listo.
- Usar la etiqueta `latest` y guardar secretos en manifiestos en texto plano.

## Pruébalo tú mismo

Ejecuta un clúster local con kind o minikube, despliega una app con tres réplicas y borra un pod para ver cómo vuelve.
