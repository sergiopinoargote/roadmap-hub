---
title: 'Cloud concepts'
summary: 'Cloud computing means renting servers, storage and services over the internet and paying only for what you use, instead of buying and running your own hardware.'
resources:
  - type: docs
    title: 'What is cloud computing'
    url: https://aws.amazon.com/what-is-cloud-computing/
  - type: docs
    title: 'Google Cloud overview'
    url: https://cloud.google.com/docs/overview
---

## Rent, do not buy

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
caption: "Own or rent?"
columns:
  - title: "Own data center"
    items:
      - "Big upfront cost"
      - "Weeks to add capacity"
      - "You maintain everything"
  - title: "Cloud"
    items:
      - "Pay as you go"
      - "Capacity in minutes"
      - "Provider maintains hardware"
```

```figure
type: layers
caption: "Key traits."
items:
  - label: "On demand"
    note: "Self-service."
    icon: user
  - label: "Elastic"
    note: "Grow and shrink."
    icon: cloud
  - label: "Pooled"
    note: "Shared data centers."
    icon: server
  - label: "Measured"
    note: "Billed by use."
    icon: database
```

## Common mistakes

- Leaving resources running and paying for idle servers.
- Assuming the cloud is automatically secure and reliable.
- Copying an old on-premises design without changes.

## Try it yourself

Open a free-tier account, start a small server, then delete it and check that billing stops.
