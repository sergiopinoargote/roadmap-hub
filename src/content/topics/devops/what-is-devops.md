---
title: 'What is DevOps'
summary: 'DevOps is a way of working where developers and operations share responsibility and use automation to deliver small changes safely and often.'
resources:
  - type: docs
    title: 'What is DevOps (AWS)'
    url: https://aws.amazon.com/devops/what-is-devops/
  - type: docs
    title: 'Google Cloud DevOps'
    url: https://cloud.google.com/devops
---

## Build it, run it

```text
DevOps = development + operations working as ONE team, with automation, to ship small changes safely and often

The loop
Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor -> (learn) -> Plan

Core ideas
- Collaboration: the team that builds it also runs it ("you build it, you run it")
- Automation: build, test, deploy and infrastructure without manual steps
- Small, frequent changes: less risk than one big release
- Fast feedback: tests and monitoring tell you quickly what broke
- Blameless learning: fix the system, not the person

DORA metrics (how good is our delivery?)
Deployment frequency    how often we release                 elite: many times a day
Lead time for changes   commit -> running in production      elite: under 1 day
Change failure rate     % of releases that cause a problem   elite: 0-15%
Time to restore         how fast we recover                  elite: under 1 hour

Typical toolchain: Git, CI/CD (GitHub Actions), Docker, Kubernetes, Terraform, Prometheus/Grafana.
DevOps is a culture first and tools second: buying tools does not make a DevOps team.
```

```figure
type: flow
caption: "The DevOps loop."
items:
  - label: "Code"
    note: "Commit small changes."
    icon: code
  - label: "Build and test"
    note: "Automatic."
    icon: gear
  - label: "Deploy"
    note: "Frequent and safe."
    icon: cloud
  - label: "Monitor and learn"
    note: "Feedback to the team."
    icon: check
```

```figure
type: compare
caption: "Walls or one team?"
columns:
  - title: "Separate teams"
    items:
      - "Handoffs and waiting"
      - "Blame when it breaks"
      - "Rare big releases"
  - title: "DevOps"
    items:
      - "Shared ownership"
      - "Automation and feedback"
      - "Small, frequent releases"
```

## Common mistakes

- Renaming the operations team "DevOps" and changing nothing else.
- Buying tools without changing how people work together.
- Measuring only speed and ignoring failure and recovery.

## Try it yourself

Write the steps from "commit" to "running in production" for a project you know, and mark which are manual.
