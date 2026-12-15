---
title: "GitOps"
summary: 'In GitOps, Git contiene lo stato desiderato dei sistemi e un controller nel cluster mantiene la realtà sincronizzata con esso. Un deploy è un commit e un rollback è un revert.'
---

## Git come fonte di verità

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
caption: "Ciclo GitOps."
items:
  - label: "Modifica in Git"
    note: "Pull request e revisione."
    icon: code
  - label: "Il controller la vede"
    note: "Argo CD o Flux."
    icon: gear
  - label: "Il cluster si aggiorna"
    note: "Applica i manifest."
    icon: cloud
  - label: "La deriva viene corretta"
    note: "La realtà coincide con Git."
    icon: check
```

```figure
type: layers
caption: "Vantaggi."
items:
  - label: "Traccia di audit"
    note: "Ogni modifica è un commit."
    icon: file
  - label: "Rollback facile"
    note: "git revert."
    icon: check
  - label: "Revisione"
    note: "Pull request."
    icon: user
  - label: "Accesso più sicuro"
    note: "Il cluster tira; la CI non ha chiavi."
    icon: lock
```

## Errori comuni

- Modificare il cluster a mano, che il self-heal poi annulla.
- Segreti in chiaro nel repository di configurazione.
- Mescolare codice applicativo e config d'ambiente, così ogni modifica al codice innesca un deploy.

## Provalo tu stesso

Installa Argo CD in un cluster locale, puntalo a un repo con un Deployment e cambia il numero di repliche con un commit.
