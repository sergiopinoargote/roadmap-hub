---
title: "Registros de contenedores"
summary: 'Un registro almacena y sirve tus artefactos de build, como imágenes de contenedor y paquetes. Etiqueta versiones con claridad, escanea y firma lo que subes y despliega por versión o digest.'
---

## Una biblioteca para tus artefactos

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
caption: "Camino del artefacto."
items:
  - label: "CI construye"
    note: "Imagen con etiqueta de versión."
    icon: gear
  - label: "Escanea y firma"
    note: "Encuentra problemas, prueba el origen."
    icon: lock
  - label: "Sube al registro"
    note: "Guardada en privado."
    icon: cloud
  - label: "El despliegue la descarga"
    note: "Por versión o digest."
    icon: server
```

```figure
type: layers
caption: "Buenas prácticas."
items:
  - label: "Etiquetas claras"
    note: "Versión y git SHA."
    icon: file
  - label: "Privado y con acceso acotado"
    note: "Credenciales de corta vida."
    icon: lock
  - label: "Escaneo de vulnerabilidades"
    note: "En cada push."
    icon: warning
  - label: "Reglas de limpieza"
    note: "Borra imágenes viejas."
    icon: database
```

## Errores comunes

- Desplegar `latest`, y nadie sabe qué se está ejecutando.
- Sobrescribir una etiqueta de release con otra imagen.
- No limpiar nunca, y el costo de almacenamiento sigue creciendo.

## Pruébalo tú mismo

Sube una imagen a un registro con etiqueta de versión y tu commit SHA, luego descárgala por digest.
