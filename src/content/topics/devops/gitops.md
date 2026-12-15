---
title: 'GitOps'
summary: 'In GitOps, Git holds the desired state of your systems and a controller in the cluster keeps reality in sync with it. A deployment is a commit, and a rollback is a revert.'
resources:
  - type: docs
    title: 'OpenGitOps'
    url: https://opengitops.dev/
  - type: docs
    title: 'Argo CD'
    url: https://argo-cd.readthedocs.io/en/stable/
---

## Git as the source of truth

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
caption: "GitOps loop."
items:
  - label: "Change in Git"
    note: "Pull request and review."
    icon: code
  - label: "Controller sees it"
    note: "Argo CD or Flux."
    icon: gear
  - label: "Cluster is updated"
    note: "Applies the manifests."
    icon: cloud
  - label: "Drift is fixed"
    note: "Reality matches Git."
    icon: check
```

```figure
type: layers
caption: "Benefits."
items:
  - label: "Audit trail"
    note: "Every change is a commit."
    icon: file
  - label: "Easy rollback"
    note: "git revert."
    icon: check
  - label: "Review"
    note: "Pull requests."
    icon: user
  - label: "Safer access"
    note: "Cluster pulls; CI has no keys."
    icon: lock
```

## Common mistakes

- Changing the cluster by hand, which self-heal then reverts.
- Plain-text secrets in the config repository.
- Mixing application code and environment config so every code change triggers a deploy.

## Try it yourself

Install Argo CD in a local cluster, point it at a repo with one Deployment and change the replica count with a commit.
