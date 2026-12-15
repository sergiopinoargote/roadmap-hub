---
title: 'Kubernetes'
summary: 'Kubernetes runs containers across many machines. You declare the state you want, such as three copies, and it keeps that state: restarts, scales, updates and routes traffic.'
resources:
  - type: docs
    title: 'Kubernetes overview'
    url: https://kubernetes.io/docs/concepts/overview/
  - type: docs
    title: 'Kubernetes basics tutorial'
    url: https://kubernetes.io/docs/tutorials/kubernetes-basics/
---

## Declare it, Kubernetes keeps it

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
caption: "Main objects."
items:
  - label: "Pod"
    note: "Runs the containers."
    icon: box
  - label: "Deployment"
    note: "Keeps N pods, rolling updates."
    icon: gear
  - label: "Service"
    note: "Stable address, load balancing."
    icon: globe
  - label: "Ingress"
    note: "HTTP routing from outside."
    icon: cloud
  - label: "ConfigMap and Secret"
    note: "Settings and secrets."
    icon: lock
```

```figure
type: flow
caption: "Self-healing."
items:
  - label: "Pod crashes"
    note: "Probe fails."
    icon: warning
  - label: "Controller notices"
    note: "Desired is 3, actual is 2."
    icon: gear
  - label: "New pod starts"
    note: "Scheduled on a node."
    icon: box
  - label: "Service routes to it"
    note: "When ready."
    icon: check
```

## Common mistakes

- No resource requests or limits, so one pod starves the others.
- No readiness probe, so traffic reaches a pod that is not ready.
- Using the `latest` tag and storing secrets in plain manifests.

## Try it yourself

Run a local cluster with kind or minikube, deploy an app with three replicas and delete one pod to watch it return.
