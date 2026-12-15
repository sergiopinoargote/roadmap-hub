---
title: 'Infrastructure as code'
summary: 'Infrastructure as Code describes your cloud resources in files that you review, version and run, so environments are repeatable instead of hand-built.'
resources:
  - type: docs
    title: 'Terraform introduction'
    url: https://developer.hashicorp.com/terraform/intro
  - type: course
    title: 'Terraform tutorials'
    url: https://developer.hashicorp.com/terraform/tutorials
---

## Servers as code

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
caption: "IaC workflow."
items:
  - label: "Write code"
    note: "Describe resources."
    icon: code
  - label: "Plan"
    note: "Preview changes."
    icon: terminal
  - label: "Review and merge"
    note: "Pull request."
    icon: check
  - label: "Apply"
    note: "Tool makes it so."
    icon: cloud
```

```figure
type: compare
caption: "Console or code?"
columns:
  - title: "Clicking in the console"
    items:
      - "Fast for a quick test"
      - "Hard to repeat"
      - "Drift and no history"
  - title: "Infrastructure as code"
    items:
      - "Repeatable and reviewed"
      - "Versioned in git"
      - "Easy to copy to new environments"
```

## Common mistakes

- Editing resources by hand, which causes drift from the code.
- Keeping the state file in git or on one laptop.
- Running apply without reading the plan.

## Try it yourself

Write Terraform for one private storage bucket, run `plan`, `apply` and then `destroy`.
