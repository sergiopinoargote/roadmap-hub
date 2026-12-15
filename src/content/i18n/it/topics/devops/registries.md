---
title: "Registry di container"
summary: 'Un registry conserva e distribuisce i tuoi artefatti di build, come immagini container e pacchetti. Etichetta le versioni con chiarezza, scansiona e firma ciò che pubblichi e distribuisci per versione o digest.'
---

## Una biblioteca per i tuoi artefatti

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
caption: "Percorso dell'artefatto."
items:
  - label: "La CI costruisce"
    note: "Immagine con tag di versione."
    icon: gear
  - label: "Scansiona e firma"
    note: "Trova problemi, prova l'origine."
    icon: lock
  - label: "Pubblica nel registry"
    note: "Conservata in privato."
    icon: cloud
  - label: "Il deploy la scarica"
    note: "Per versione o digest."
    icon: server
```

```figure
type: layers
caption: "Buone pratiche."
items:
  - label: "Tag chiari"
    note: "Versione e git SHA."
    icon: file
  - label: "Privato e con accesso limitato"
    note: "Credenziali di breve durata."
    icon: lock
  - label: "Scansione delle vulnerabilità"
    note: "A ogni push."
    icon: warning
  - label: "Regole di pulizia"
    note: "Elimina le immagini vecchie."
    icon: database
```

## Errori comuni

- Distribuire `latest`, così nessuno sa cosa gira.
- Sovrascrivere un tag di release con un'altra immagine.
- Non pulire mai, così i costi di archiviazione continuano a crescere.

## Provalo tu stesso

Pubblica un'immagine in un registry con tag di versione e il tuo commit SHA, poi scaricala per digest.
