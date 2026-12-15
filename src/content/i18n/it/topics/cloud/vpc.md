---
title: "Reti virtuali"
summary: 'Una VPC è la tua rete privata nel cloud. Metti solo i load balancer nelle subnet pubbliche, tieni app e database privati e concatena i security group così ogni livello parla solo con il successivo.'
---

## La tua rete, le tue regole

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
caption: "Livelli di rete."
items:
  - label: "Subnet pubblica"
    note: "Load balancer e NAT."
    icon: globe
  - label: "Subnet privata delle app"
    note: "Server applicativi."
    icon: server
  - label: "Subnet privata dei dati"
    note: "Database, senza rotta verso internet."
    icon: database
  - label: "Security group"
    note: "Consentono solo il necessario."
    icon: lock
```

```figure
type: flow
caption: "Percorso consentito."
items:
  - label: "Internet"
    note: "Solo porta 443."
    icon: globe
  - label: "Load balancer"
    note: "Subnet pubblica."
    icon: gear
  - label: "Server app"
    note: "Solo dal balancer."
    icon: server
  - label: "Database"
    note: "Solo dall'app."
    icon: database
```

## Errori comuni

- Mettere i database in subnet pubbliche con IP pubblici.
- Security group aperti a 0.0.0.0/0 sulle porte di amministrazione.
- Intervalli IP sovrapposti che impediscono di collegare reti più avanti.

## Provalo tu stesso

Disegna una VPC con due zone, subnet pubbliche e private, e scrivi quale security group può parlare con quale.
