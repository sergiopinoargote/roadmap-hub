---
title: 'Virtual networks'
summary: 'A VPC is your own private network in the cloud. Put only load balancers in public subnets, keep apps and databases private, and chain security groups so each layer talks only to the next.'
resources:
  - type: docs
    title: 'What is Amazon VPC'
    url: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
  - type: docs
    title: 'Cloudflare learning centre'
    url: https://www.cloudflare.com/learning/
---

## Your network, your rules

```text
VPC (Virtual Private Cloud): your private network inside the cloud

10.0.0.0/16  (65,536 addresses) split into subnets across zones

PUBLIC subnets   (route to an Internet Gateway)    load balancers, NAT gateway
PRIVATE subnets  (no direct route from internet)   app servers, databases
                 outbound via NAT gateway only (updates, external APIs)

VPC 10.0.0.0/16
 ├─ public-a  10.0.1.0/24  (zone a)   ALB, NAT
 ├─ public-b  10.0.2.0/24  (zone b)   ALB, NAT
 ├─ app-a     10.0.11.0/24 (zone a)   app servers      <- private
 ├─ app-b     10.0.12.0/24 (zone b)   app servers      <- private
 └─ db-a/b    10.0.21.0/24 ...        databases        <- private, no internet route

Security groups: stateful firewall per resource, allow-lists only
  alb-sg:  allow 443 from anywhere
  app-sg:  allow 3000 ONLY from alb-sg
  db-sg:   allow 5432 ONLY from app-sg

# Terraform sketch
resource "aws_vpc" "main" { cidr_block = "10.0.0.0/16" }
resource "aws_subnet" "app_a" { vpc_id = aws_vpc.main.id, cidr_block = "10.0.11.0/24", availability_zone = "eu-west-1a" }

Extras: VPC peering / transit gateway (connect VPCs), VPN or Direct Connect (connect to your office),
VPC endpoints (reach storage privately), flow logs (see traffic). Plan CIDR ranges so they do not overlap.
```

```figure
type: layers
caption: "Network layers."
items:
  - label: "Public subnet"
    note: "Load balancer and NAT."
    icon: globe
  - label: "Private app subnet"
    note: "Application servers."
    icon: server
  - label: "Private data subnet"
    note: "Databases, no internet route."
    icon: database
  - label: "Security groups"
    note: "Allow only what is needed."
    icon: lock
```

```figure
type: flow
caption: "Allowed path."
items:
  - label: "Internet"
    note: "Port 443 only."
    icon: globe
  - label: "Load balancer"
    note: "Public subnet."
    icon: gear
  - label: "App servers"
    note: "Only from the balancer."
    icon: server
  - label: "Database"
    note: "Only from the app."
    icon: database
```

## Common mistakes

- Putting databases in public subnets with public IPs.
- Security groups open to 0.0.0.0/0 on admin ports.
- Overlapping IP ranges that block connecting networks later.

## Try it yourself

Draw a VPC with two zones, public and private subnets, and write which security group may talk to which.
