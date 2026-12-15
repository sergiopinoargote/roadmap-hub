---
title: "Kubernetes"
summary: 'Kubernetes esegue container su molte macchine. Dichiari lo stato che vuoi, come tre copie, e lui lo mantiene: riavvia, scala, aggiorna e instrada il traffico.'
---

## Dichiaralo, Kubernetes lo mantiene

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
caption: "Oggetti principali."
items:
  - label: "Pod"
    note: "Esegue i container."
    icon: box
  - label: "Deployment"
    note: "Mantiene N pod, aggiornamenti graduali."
    icon: gear
  - label: "Service"
    note: "Indirizzo stabile, bilanciamento."
    icon: globe
  - label: "Ingress"
    note: "Instradamento HTTP dall'esterno."
    icon: cloud
  - label: "ConfigMap e Secret"
    note: "Impostazioni e segreti."
    icon: lock
```

```figure
type: flow
caption: "Autoriparazione."
items:
  - label: "Un pod va in crash"
    note: "La sonda fallisce."
    icon: warning
  - label: "Il controller se ne accorge"
    note: "Desiderati 3, attuali 2."
    icon: gear
  - label: "Parte un nuovo pod"
    note: "Schedulato su un nodo."
    icon: box
  - label: "Il Service instrada verso di esso"
    note: "Quando è pronto."
    icon: check
```

## Errori comuni

- Nessun request né limit di risorse, così un pod affama gli altri.
- Nessuna readiness probe, così il traffico arriva a un pod non pronto.
- Usare il tag `latest` e salvare segreti in manifest in chiaro.

## Provalo tu stesso

Esegui un cluster locale con kind o minikube, distribuisci un'app con tre repliche ed elimina un pod per vederlo tornare.
