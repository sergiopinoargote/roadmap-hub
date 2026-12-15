---
title: "GitOps"
summary: 'En GitOps, Git guarda el estado deseado de tus sistemas y un controlador en el clúster mantiene la realidad sincronizada con él. Un despliegue es un commit y un rollback es un revert.'
---

## Git como fuente de verdad

```yaml
GitOps: Git is the single source of truth for what runs. A controller makes reality match Git.

Developer -> pull request -> merge to main
                                  |
        Git repo (YAML manifests / Helm / Kustomize)  <--- desired state
                                  |  controller (Argo CD, Flux) in the cluster watches
                                  v
        Cluster  ---- compares actual vs desired ----> applies changes, fixes drift

Two repos is common: app code (CI builds an image) and config repo (manifests, image tags).

# CI after tests: build image, then update the tag in the config repo
docker build -t registry.example.com/shop:$GIT_SHA . && docker push registry.example.com/shop:$GIT_SHA
yq -i '.spec.template.spec.containers[0].image = "registry.example.com/shop:'$GIT_SHA'"' deploy/prod/deployment.yaml
git commit -am "shop: release $GIT_SHA" && git push        # this commit IS the release

# Argo CD Application
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata: { name: shop-prod, namespace: argocd }
spec:
  project: default
  source: { repoURL: https://git.example.com/org/config.git, path: deploy/prod, targetRevision: main }
  destination: { server: https://kubernetes.default.svc, namespace: shop }
  syncPolicy: { automated: { prune: true, selfHeal: true } }   # selfHeal undoes manual changes

Benefits: full audit trail (git log), rollback = git revert, review via pull requests,
no cluster credentials in CI (the controller pulls), easy to rebuild a cluster from Git.
Secrets: do not store plain secrets in Git; use Sealed Secrets, SOPS or External Secrets.
```

```figure
type: flow
caption: "Bucle GitOps."
items:
  - label: "Cambio en Git"
    note: "Pull request y revisión."
    icon: code
  - label: "El controlador lo ve"
    note: "Argo CD o Flux."
    icon: gear
  - label: "Se actualiza el clúster"
    note: "Aplica los manifiestos."
    icon: cloud
  - label: "Se corrige la deriva"
    note: "La realidad coincide con Git."
    icon: check
```

```figure
type: layers
caption: "Beneficios."
items:
  - label: "Rastro de auditoría"
    note: "Cada cambio es un commit."
    icon: file
  - label: "Rollback fácil"
    note: "git revert."
    icon: check
  - label: "Revisión"
    note: "Pull requests."
    icon: user
  - label: "Acceso más seguro"
    note: "El clúster tira; CI no tiene llaves."
    icon: lock
```

## Errores comunes

- Cambiar el clúster a mano, y el self-heal lo revierte.
- Secretos en texto plano en el repositorio de configuración.
- Mezclar código de aplicación y configuración de entorno, y cada cambio de código dispara un despliegue.

## Pruébalo tú mismo

Instala Argo CD en un clúster local, apúntalo a un repo con un Deployment y cambia el número de réplicas con un commit.
