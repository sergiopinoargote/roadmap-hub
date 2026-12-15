---
title: "Redes virtuales"
summary: 'Una VPC es tu propia red privada en la nube. Pon solo balanceadores en subredes públicas, mantén apps y bases de datos privadas y encadena grupos de seguridad para que cada capa hable solo con la siguiente.'
---

## Tu red, tus reglas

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
caption: "Capas de red."
items:
  - label: "Subred pública"
    note: "Balanceador y NAT."
    icon: globe
  - label: "Subred privada de apps"
    note: "Servidores de aplicación."
    icon: server
  - label: "Subred privada de datos"
    note: "Bases de datos, sin ruta a internet."
    icon: database
  - label: "Grupos de seguridad"
    note: "Permiten solo lo necesario."
    icon: lock
```

```figure
type: flow
caption: "Camino permitido."
items:
  - label: "Internet"
    note: "Solo puerto 443."
    icon: globe
  - label: "Balanceador"
    note: "Subred pública."
    icon: gear
  - label: "Servidores de app"
    note: "Solo desde el balanceador."
    icon: server
  - label: "Base de datos"
    note: "Solo desde la app."
    icon: database
```

## Errores comunes

- Poner bases de datos en subredes públicas con IP públicas.
- Grupos de seguridad abiertos a 0.0.0.0/0 en puertos de administración.
- Rangos de IP solapados que impiden conectar redes después.

## Pruébalo tú mismo

Dibuja una VPC con dos zonas, subredes públicas y privadas, y escribe qué grupo de seguridad puede hablar con cuál.
