---
title: 'Cloud providers'
summary: 'AWS, Azure and Google Cloud offer the same core ideas under different names. Pick one provider that fits your team, and learn its identity, network, compute, storage and monitoring first.'
resources:
  - type: docs
    title: 'AWS documentation'
    url: https://docs.aws.amazon.com/
  - type: docs
    title: 'Google Cloud documentation'
    url: https://cloud.google.com/docs
---

## Same ideas, different names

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
caption: "Core services to learn."
items:
  - label: "Identity"
    note: "IAM, roles."
    icon: lock
  - label: "Network"
    note: "VPC, subnets."
    icon: globe
  - label: "Compute"
    note: "VMs, containers, functions."
    icon: server
  - label: "Storage and databases"
    note: "Objects and managed DBs."
    icon: database
  - label: "Monitoring"
    note: "Metrics and logs."
    icon: gear
```

```figure
type: compare
caption: "Pick one or many?"
columns:
  - title: "One provider"
    items:
      - "Faster to learn"
      - "Simpler operations"
      - "Some lock-in"
  - title: "Multi-cloud"
    items:
      - "Less dependence on one vendor"
      - "Double skills and tooling"
      - "Higher cost and complexity"
```

## Common mistakes

- Choosing by hype instead of team skills and needs.
- Going multi-cloud with no clear reason.
- Using many proprietary services without thinking about moving later.

## Try it yourself

Make a table that maps five services from one provider to their equivalents in another.
