---
title: 'Well-architected design'
summary: 'A well-architected framework gives you six pillars to review a cloud design: operations, security, reliability, performance, cost and sustainability.'
resources:
  - type: docs
    title: 'AWS Well-Architected'
    url: https://aws.amazon.com/architecture/well-architected/
  - type: docs
    title: 'Google Cloud Architecture Framework'
    url: https://cloud.google.com/architecture/framework
---

## A checklist for good design

```text
Well-Architected Framework: six pillars to review any cloud design (AWS; Azure and Google have similar ones)

1. Operational excellence  automate, small reversible changes, learn from incidents, runbooks
2. Security                identity, encryption, network isolation, detect and respond
3. Reliability             recover automatically, scale, test failure, backups, multi-zone
4. Performance efficiency  right resource type and size, measure, use caching and CDN
5. Cost optimization       pay for what you need, tag, right-size, commitments, delete waste
6. Sustainability          fewer idle resources, efficient regions, managed services

How to use it: for each pillar ask questions of your system
- Reliability:  What happens if one zone fails? When did we last restore a backup?
- Security:     Who can reach the database? Are secrets rotated? Is everything logged?
- Cost:         Which team owns this bill? Is anything idle?
- Performance:  Where is the bottleneck? Do we measure p95 latency?
- Operations:   Can we deploy and roll back without fear? Are alerts actionable?

Review process: workshop -> list risks (high / medium / low) -> pick top 3 fixes -> schedule -> repeat each
quarter or before a big launch. Tools: provider review tool, Trusted Advisor / Advisor, config checkers.
Pillars pull against each other (more reliability costs more): record the trade-offs you accept.
```

```figure
type: layers
caption: "Six pillars."
items:
  - label: "Operational excellence"
    note: "Automate and learn."
    icon: gear
  - label: "Security"
    note: "Protect data and access."
    icon: lock
  - label: "Reliability"
    note: "Recover and scale."
    icon: check
  - label: "Performance"
    note: "Right size, measure."
    icon: server
  - label: "Cost and sustainability"
    note: "Pay for what you need."
    icon: database
```

```figure
type: flow
caption: "A review."
items:
  - label: "Ask the questions"
    note: "Per pillar."
    icon: file
  - label: "List risks"
    note: "High, medium, low."
    icon: warning
  - label: "Fix the top three"
    note: "Schedule them."
    icon: gear
  - label: "Repeat"
    note: "Each quarter."
    icon: check
```

## Common mistakes

- Reviewing only once, then never again.
- Focusing on one pillar, such as cost, and ignoring the others.
- Listing risks without owners or dates.

## Try it yourself

Answer two questions from each pillar for an app you know and find your three biggest risks.
