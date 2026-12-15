---
title: 'Infrastructure as code'
summary: 'Terraform lets you describe infrastructure in files, preview changes with a plan, then apply them. State records what exists, and modules let you reuse code.'
resources:
  - type: docs
    title: 'Terraform introduction'
    url: https://developer.hashicorp.com/terraform/intro
  - type: course
    title: 'Terraform tutorials'
    url: https://developer.hashicorp.com/terraform/tutorials
---

## Plan, then apply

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
caption: "Terraform workflow."
items:
  - label: "Write .tf files"
    note: "Describe resources."
    icon: code
  - label: "init and validate"
    note: "Providers and syntax."
    icon: terminal
  - label: "plan"
    note: "See + ~ - changes."
    icon: file
  - label: "apply"
    note: "Create and update."
    icon: cloud
```

```figure
type: layers
caption: "Core concepts."
items:
  - label: "Provider"
    note: "Talks to the cloud API."
    icon: cloud
  - label: "Resource"
    note: "A real thing to manage."
    icon: server
  - label: "Module"
    note: "Reusable package."
    icon: box
  - label: "State"
    note: "What Terraform believes exists."
    icon: database
```

## Common mistakes

- Local state on one laptop with no locking.
- Applying without reading the plan, including destroys.
- Secrets in code or in the state without protection.

## Try it yourself

Write Terraform for a private storage bucket, run plan and apply, change a tag and read the plan again.
