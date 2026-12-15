---
title: "Provider cloud"
summary: 'AWS, Azure e Google Cloud offrono le stesse idee di base con nomi diversi. Scegli un provider adatto al tuo team e impara prima identità, rete, calcolo, archiviazione e monitoraggio.'
---

## Stesse idee, nomi diversi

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
caption: "Servizi base da imparare."
items:
  - label: "Identità"
    note: "IAM, ruoli."
    icon: lock
  - label: "Rete"
    note: "VPC, subnet."
    icon: globe
  - label: "Calcolo"
    note: "VM, container, funzioni."
    icon: server
  - label: "Archiviazione e database"
    note: "Oggetti e DB gestiti."
    icon: database
  - label: "Monitoraggio"
    note: "Metriche e log."
    icon: gear
```

```figure
type: compare
caption: "Uno o molti?"
columns:
  - title: "Un provider"
    items:
      - "Più veloce da imparare"
      - "Operatività più semplice"
      - "Un po' di lock-in"
  - title: "Multi-cloud"
    items:
      - "Meno dipendenza da un fornitore"
      - "Doppie competenze e strumenti"
      - "Più costi e complessità"
```

## Errori comuni

- Scegliere per moda invece che per competenze e bisogni del team.
- Andare in multi-cloud senza una ragione chiara.
- Usare molti servizi proprietari senza pensare a migrare dopo.

## Provalo tu stesso

Fai una tabella che associa cinque servizi di un provider ai loro equivalenti in un altro.
