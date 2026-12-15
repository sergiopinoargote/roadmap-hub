---
title: "Proveedores de nube"
summary: 'AWS, Azure y Google Cloud ofrecen las mismas ideas básicas con distintos nombres. Elige un proveedor que encaje con tu equipo y aprende primero su identidad, red, cómputo, almacenamiento y monitoreo.'
---

## Mismas ideas, distintos nombres

```text
Cloud providers: the big three plus others

AWS (Amazon)        largest, most services, mature      EC2, S3, RDS, Lambda, EKS, IAM
Azure (Microsoft)   strong with Microsoft/enterprise    VMs, Blob, SQL, Functions, AKS, Entra ID
Google Cloud        data, ML, Kubernetes roots          Compute Engine, Cloud Storage, BigQuery, Cloud Run, GKE
Others              DigitalOcean, Hetzner, Cloudflare, Vercel, Fly.io: simpler or cheaper for small teams

Same ideas, different names
Concept             AWS              Azure                Google Cloud
Virtual machine     EC2              Virtual Machines     Compute Engine
Object storage      S3               Blob Storage         Cloud Storage
Managed SQL         RDS / Aurora     Azure SQL / Flexible Postgres   Cloud SQL / AlloyDB
Serverless function Lambda           Functions            Cloud Functions / Cloud Run
Kubernetes          EKS              AKS                  GKE
Private network     VPC              VNet                 VPC
Identity            IAM              Entra ID / RBAC      IAM
Monitoring          CloudWatch       Monitor              Cloud Monitoring

How to choose
1. What your team already knows and the company already uses (accounts, contracts, SSO)
2. The services you need and regional availability
3. Price and free tier; compliance (e.g. data residency)
4. Support and ecosystem
5. Lock-in: managed proprietary services are convenient but harder to leave.
   Reduce it with containers, Terraform and open standards where it matters. Multi-cloud has real costs: do it only for a reason.

Start: pick ONE provider, learn its core: IAM, network, compute, storage, database, monitoring.
```

```figure
type: layers
caption: "Servicios básicos que aprender."
items:
  - label: "Identidad"
    note: "IAM, roles."
    icon: lock
  - label: "Red"
    note: "VPC, subredes."
    icon: globe
  - label: "Cómputo"
    note: "VM, contenedores, funciones."
    icon: server
  - label: "Almacenamiento y bases de datos"
    note: "Objetos y BD gestionadas."
    icon: database
  - label: "Monitoreo"
    note: "Métricas y logs."
    icon: gear
```

```figure
type: compare
caption: "¿Uno o varios?"
columns:
  - title: "Un proveedor"
    items:
      - "Más rápido de aprender"
      - "Operación más simple"
      - "Algo de lock-in"
  - title: "Multi-cloud"
    items:
      - "Menos dependencia de un proveedor"
      - "Doble de habilidades y herramientas"
      - "Más costo y complejidad"
```

## Errores comunes

- Elegir por moda en vez de por habilidades y necesidades del equipo.
- Ir a multi-cloud sin una razón clara.
- Usar muchos servicios propietarios sin pensar en migrar después.

## Pruébalo tú mismo

Haz una tabla que relacione cinco servicios de un proveedor con sus equivalentes en otro.
