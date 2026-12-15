---
title: "Infrastruttura come codice"
summary: 'L''Infrastructure as Code descrive le tue risorse cloud in file che rivedi, versioni ed esegui, così gli ambienti sono ripetibili invece che fatti a mano.'
---

## Server come codice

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
caption: "Flusso IaC."
items:
  - label: "Scrivi codice"
    note: "Descrivi le risorse."
    icon: code
  - label: "Plan"
    note: "Anteprima delle modifiche."
    icon: terminal
  - label: "Rivedi e unisci"
    note: "Pull request."
    icon: check
  - label: "Applica"
    note: "Lo strumento le realizza."
    icon: cloud
```

```figure
type: compare
caption: "Console o codice?"
columns:
  - title: "Clic nella console"
    items:
      - "Veloce per una prova"
      - "Difficile da ripetere"
      - "Deriva e nessuna cronologia"
  - title: "Infrastructure as code"
    items:
      - "Ripetibile e rivista"
      - "Versionata in git"
      - "Facile da copiare in nuovi ambienti"
```

## Errori comuni

- Modificare le risorse a mano, causando deriva dal codice.
- Tenere il file di stato in git o su un solo portatile.
- Eseguire apply senza leggere il plan.

## Provalo tu stesso

Scrivi Terraform per un bucket di archiviazione privato, esegui `plan`, `apply` e poi `destroy`.
