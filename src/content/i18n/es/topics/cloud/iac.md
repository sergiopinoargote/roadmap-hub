---
title: "Infraestructura como código"
summary: 'La infraestructura como código describe tus recursos cloud en archivos que revisas, versionas y ejecutas, así los entornos son repetibles en vez de hechos a mano.'
---

## Servidores como código

```text
Infrastructure as Code (IaC): describe servers, networks and databases in files, not by clicking

Benefits: repeatable, reviewed in pull requests, versioned in git, copyable to new environments,
          no "snowflake" servers nobody can rebuild.

Declarative (Terraform, CloudFormation, Pulumi): you say WHAT you want; the tool works out HOW.

# Terraform
terraform {
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
}
variable "env" { type = string }

resource "aws_s3_bucket" "assets" {
  bucket = "myshop-assets-${var.env}"
}
resource "aws_s3_bucket_public_access_block" "assets" {
  bucket                  = aws_s3_bucket.assets.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

terraform init                 # download providers
terraform plan -var env=dev    # PREVIEW the changes
terraform apply -var env=dev   # make them
terraform destroy              # remove everything

State file: Terraform remembers what it created. Store it remotely (S3 + locking), never in git,
it can contain secrets.
Workflow: change code -> pull request -> plan shown in review -> merge -> apply in CI.
Avoid drift: do not change resources by hand in the console.
```

```figure
type: flow
caption: "Flujo de IaC."
items:
  - label: "Escribe código"
    note: "Describe recursos."
    icon: code
  - label: "Plan"
    note: "Previsualiza cambios."
    icon: terminal
  - label: "Revisa y fusiona"
    note: "Pull request."
    icon: check
  - label: "Aplica"
    note: "La herramienta lo hace realidad."
    icon: cloud
```

```figure
type: compare
caption: "¿Consola o código?"
columns:
  - title: "Clics en la consola"
    items:
      - "Rápido para una prueba"
      - "Difícil de repetir"
      - "Deriva y sin historial"
  - title: "Infraestructura como código"
    items:
      - "Repetible y revisada"
      - "Versionada en git"
      - "Fácil de copiar a nuevos entornos"
```

## Errores comunes

- Editar recursos a mano, lo que genera deriva respecto al código.
- Guardar el archivo de estado en git o en un solo portátil.
- Ejecutar apply sin leer el plan.

## Pruébalo tú mismo

Escribe Terraform para un bucket de almacenamiento privado, ejecuta `plan`, `apply` y luego `destroy`.
