---
title: "Infraestructura como código"
summary: 'Terraform te permite describir infraestructura en archivos, previsualizar cambios con un plan y luego aplicarlos. El state registra lo que existe y los módulos permiten reutilizar código.'
---

## Planifica y luego aplica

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
caption: "Flujo de Terraform."
items:
  - label: "Escribe archivos .tf"
    note: "Describe recursos."
    icon: code
  - label: "init y validate"
    note: "Proveedores y sintaxis."
    icon: terminal
  - label: "plan"
    note: "Ve los cambios + ~ -."
    icon: file
  - label: "apply"
    note: "Crea y actualiza."
    icon: cloud
```

```figure
type: layers
caption: "Conceptos clave."
items:
  - label: "Proveedor"
    note: "Habla con la API de la nube."
    icon: cloud
  - label: "Recurso"
    note: "Una cosa real a gestionar."
    icon: server
  - label: "Módulo"
    note: "Paquete reutilizable."
    icon: box
  - label: "State"
    note: "Lo que Terraform cree que existe."
    icon: database
```

## Errores comunes

- State local en un solo portátil y sin bloqueo.
- Aplicar sin leer el plan, incluidas las destrucciones.
- Secretos en el código o en el state sin protección.

## Pruébalo tú mismo

Escribe Terraform para un bucket de almacenamiento privado, ejecuta plan y apply, cambia una etiqueta y lee el plan otra vez.
