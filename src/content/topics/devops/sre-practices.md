---
title: 'SRE practices'
summary: 'SRE applies software engineering to operations. It uses SLIs and SLOs to set a reliability target, and an error budget to balance new features against stability.'
resources:
  - type: docs
    title: 'Google SRE book'
    url: https://sre.google/sre-book/table-of-contents/
  - type: docs
    title: 'Service level objectives'
    url: https://sre.google/sre-book/service-level-objectives/
---

## Reliability with numbers

```yaml
SRE (Site Reliability Engineering): treat operations as a software problem, with numbers

SLI  Service Level Indicator   a measurement:   % of requests that succeed in under 300 ms
SLO  Service Level Objective   your target:     99.9% of requests good over 30 days
SLA  Service Level Agreement   a contract with penalties, looser than the SLO (e.g. 99.5%)

Error budget = 100% - SLO = 0.1%   ->  about 43 minutes of "bad" per 30 days (at 99.9%)
- Budget left: ship features faster, take risks
- Budget spent: freeze risky releases, work on reliability
This turns "reliability vs speed" from an argument into a shared number.

Burn-rate alert: page when you consume the budget much faster than planned (e.g. 2% of the monthly budget in 1 hour).

Toil = manual, repetitive, automatable work with no lasting value. Keep it under ~50% of SRE time; automate the rest.

Practices
- Monitoring on golden signals, alerts on SLO burn
- Incident response + blameless postmortems, with tracked action items
- Capacity planning and load testing; gradual rollouts; automatic rollback
- On-call that is sustainable: rotations, handoffs, runbooks, compensation, limits on pages per shift
- Chaos engineering / game days: break things on purpose to learn
- Production readiness reviews before a new service launches

# Example SLO definition
service: checkout
sli: good_requests / valid_requests    # good = status < 500 and latency < 300 ms
slo: 99.9
window: 30d
Pick SLOs users would notice, not 100%. 100% is the wrong target: it is too costly and blocks all change.
```

```figure
type: layers
caption: "Key terms."
items:
  - label: "SLI"
    note: "What you measure."
    icon: database
  - label: "SLO"
    note: "The goal you set."
    icon: check
  - label: "SLA"
    note: "A contract with penalties."
    icon: file
  - label: "Error budget"
    note: "Allowed unreliability."
    icon: warning
```

```figure
type: flow
caption: "Using the budget."
items:
  - label: "Measure SLI"
    note: "Good vs total requests."
    icon: database
  - label: "Compare to SLO"
    note: "Budget left?"
    icon: gear
  - label: "Budget left"
    note: "Ship faster."
    icon: check
  - label: "Budget spent"
    note: "Focus on reliability."
    icon: warning
```

## Common mistakes

- Targeting 100%, which is too costly and blocks every change.
- SLOs on internal numbers users do not feel.
- Letting toil grow until the team can only fight fires.

## Try it yourself

Define one SLI and SLO for a service you know, and compute how many minutes of error budget it has per month.
