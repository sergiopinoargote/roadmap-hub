---
title: 'Container registries'
summary: 'A registry stores and serves your build artifacts, such as container images and packages. Tag versions clearly, scan and sign what you push, and deploy by version or digest.'
resources:
  - type: docs
    title: 'Docker Hub'
    url: https://docs.docker.com/docker-hub/
  - type: docs
    title: 'Trivy scanner'
    url: https://trivy.dev/
---

## A library for your artifacts

```bash
Registries: storage and distribution for artifacts (container images, packages)

Container registries: Docker Hub, GitHub Container Registry (ghcr.io), AWS ECR, Google Artifact Registry, Azure ACR, Harbor (self-hosted)
Package registries:   npm, PyPI, Maven Central, NuGet  (public)  +  private ones (Artifactory, Nexus, GitHub Packages)

Image name = registry / repository : tag   (or @sha256:digest)
ghcr.io/acme/shop:1.4.2

# Build, tag, push (in CI)
echo "$REGISTRY_TOKEN" | docker login ghcr.io -u "$USER" --password-stdin
docker build -t ghcr.io/acme/shop:1.4.2 -t ghcr.io/acme/shop:$GIT_SHA .
docker push ghcr.io/acme/shop:1.4.2

# Deploy by DIGEST so it is exactly the image you tested
docker pull ghcr.io/acme/shop@sha256:9f1c...e2

Good practice
- Tags: semantic version + git SHA. Do not deploy `latest`. Treat release tags as immutable.
- Private registry for your own images; short-lived, narrow credentials (a CI role, not a person)
- Scan images for vulnerabilities on push; sign them (cosign) and verify before deploy
- Cache/mirror public images (Docker Hub rate limits, supply-chain safety)
- Lifecycle policies: delete old untagged images to save money
- Replicate to the regions where you run (speed, availability)
- Keep a Software Bill of Materials (SBOM) for what is inside
```

```figure
type: flow
caption: "Artifact path."
items:
  - label: "CI builds"
    note: "Image with version tag."
    icon: gear
  - label: "Scan and sign"
    note: "Find problems, prove origin."
    icon: lock
  - label: "Push to registry"
    note: "Stored privately."
    icon: cloud
  - label: "Deploy pulls"
    note: "By version or digest."
    icon: server
```

```figure
type: layers
caption: "Good practice."
items:
  - label: "Clear tags"
    note: "Version and git SHA."
    icon: file
  - label: "Private and scoped access"
    note: "Short-lived credentials."
    icon: lock
  - label: "Vulnerability scan"
    note: "On every push."
    icon: warning
  - label: "Cleanup rules"
    note: "Delete old images."
    icon: database
```

## Common mistakes

- Deploying `latest`, so nobody knows what is running.
- Overwriting a release tag with a different image.
- Never cleaning up, so storage costs keep growing.

## Try it yourself

Push an image to a registry with a version tag and your commit SHA, then pull it by digest.
