---
title: "Concetti del cloud"
summary: 'Il cloud computing significa noleggiare server, archiviazione e servizi via internet e pagare solo ciò che usi, invece di comprare e gestire hardware proprio.'
---

## Noleggia, non comprare

```text
Cloud computing: rent computing power over the internet, pay for what you use

Five traits (NIST)
1. On-demand self-service   click or API call, no purchase order
2. Broad network access     reachable from anywhere
3. Resource pooling         many customers share big data centers
4. Rapid elasticity         add or remove capacity in minutes
5. Measured service         billed per second, GB or request

Main providers: AWS, Microsoft Azure, Google Cloud (plus DigitalOcean, Cloudflare, ...)

Own servers (on-premises)           Cloud
Buy hardware up front (CapEx)       Pay as you go (OpEx)
Weeks to add capacity               Minutes
You run the data center             Provider runs it
Sized for the peak, idle most days  Scales with real demand

# Launch a server with one command (AWS CLI)
aws ec2 run-instances --image-id ami-0abc1234 --instance-type t3.micro --count 1

Deployment models: public cloud, private cloud, hybrid (both), multi-cloud (several providers).
```

```figure
type: compare
caption: "Proprio o noleggiato?"
columns:
  - title: "Data center proprio"
    items:
      - "Grande costo iniziale"
      - "Settimane per aggiungere capacità"
      - "Mantieni tutto tu"
  - title: "Cloud"
    items:
      - "Paghi a consumo"
      - "Capacità in minuti"
      - "Il provider mantiene l'hardware"
```

```figure
type: layers
caption: "Tratti chiave."
items:
  - label: "On demand"
    note: "Self-service."
    icon: user
  - label: "Elastico"
    note: "Cresce e si riduce."
    icon: cloud
  - label: "Condiviso"
    note: "Data center condivisi."
    icon: server
  - label: "Misurato"
    note: "Fatturato a consumo."
    icon: database
```

## Errori comuni

- Lasciare risorse accese e pagare server inattivi.
- Dare per scontato che il cloud sia sicuro e affidabile da solo.
- Copiare un vecchio progetto on-premises senza modifiche.

## Provalo tu stesso

Apri un account free tier, avvia un piccolo server, poi eliminalo e verifica che la fatturazione si fermi.
