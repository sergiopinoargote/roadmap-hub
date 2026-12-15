---
title: "Infrastruttura come codice"
summary: 'Terraform ti permette di descrivere l''infrastruttura in file, vedere in anteprima le modifiche con un plan e poi applicarle. Lo state registra ciò che esiste e i moduli permettono di riusare il codice.'
---

## Pianifica, poi applica

```text
Terraform: define infrastructure in .tf files, preview, then apply

# main.tf: a network, a server and a database
terraform {
  required_version = ">= 1.6"
  required_providers { aws = { source = "hashicorp/aws", version = "~> 5.0" } }
  backend "s3" {                       # remote state with locking
    bucket = "myorg-tfstate"
    key    = "shop/prod.tfstate"
    region = "eu-west-1"
    dynamodb_table = "tf-locks"
    encrypt = true
  }
}
provider "aws" { region = var.region }

variable "region"      { type = string, default = "eu-west-1" }
variable "db_password" { type = string, sensitive = true }       # never commit values

module "network" {                     # reuse code with modules
  source = "./modules/network"
  cidr   = "10.0.0.0/16"
}
resource "aws_instance" "app" {
  ami           = data.aws_ami.ubuntu.id              # data source: read something existing
  instance_type = "t3.small"
  subnet_id     = module.network.private_subnet_ids[0]
  tags          = { Name = "shop-app", env = "prod" }
}
output "app_ip" { value = aws_instance.app.private_ip }

terraform init          # download providers and modules, set up the backend
terraform fmt && terraform validate
terraform plan -out=tfplan      # what WILL change (+ create, ~ update, - destroy)
terraform apply tfplan
terraform destroy

Concepts: provider (the API), resource (a thing), data source (read-only lookup), variable/output,
module (reusable package), state (what Terraform believes exists).
Rules: remote state with locking, one state per environment, review the plan in pull requests,
never edit the console by hand, never put secrets in code (use a secrets manager).
```

```figure
type: flow
caption: "Flusso di Terraform."
items:
  - label: "Scrivi file .tf"
    note: "Descrivi le risorse."
    icon: code
  - label: "init e validate"
    note: "Provider e sintassi."
    icon: terminal
  - label: "plan"
    note: "Vedi le modifiche + ~ -."
    icon: file
  - label: "apply"
    note: "Crea e aggiorna."
    icon: cloud
```

```figure
type: layers
caption: "Concetti chiave."
items:
  - label: "Provider"
    note: "Parla con l'API del cloud."
    icon: cloud
  - label: "Risorsa"
    note: "Una cosa reale da gestire."
    icon: server
  - label: "Modulo"
    note: "Pacchetto riutilizzabile."
    icon: box
  - label: "State"
    note: "Ciò che Terraform crede esista."
    icon: database
```

## Errori comuni

- State locale su un solo portatile e senza lock.
- Applicare senza leggere il plan, incluse le distruzioni.
- Segreti nel codice o nello state senza protezione.

## Provalo tu stesso

Scrivi Terraform per un bucket di archiviazione privato, esegui plan e apply, cambia un tag e rileggi il plan.
