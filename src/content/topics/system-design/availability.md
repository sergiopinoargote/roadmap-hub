---
title: 'Availability and redundancy'
summary: 'Availability is the share of time a system works. Higher availability needs redundancy, automatic recovery and safe releases, and each extra nine costs much more.'
resources:
  - type: docs
    title: 'Embracing risk (SRE book)'
    url: https://sre.google/sre-book/embracing-risk/
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## Count the nines

```text
Availability = uptime / total time

99%     -> 3.65 days of downtime per year
99.9%   -> 8.76 hours per year       ("three nines")
99.99%  -> 52 minutes per year
99.999% -> 5 minutes per year        (very expensive)

Components in a chain multiply:  99.9% x 99.9% x 99.9% = 99.7%
Redundant copies in parallel improve it: two 99% servers -> 1 - (0.01 x 0.01) = 99.99%

How to raise it
1. Remove single points of failure: 2+ app servers, replicated DB, 2+ load balancers
2. Spread across zones (data centers), then regions for the most critical systems
3. Health checks + automatic failover
4. Safe deploys: rolling or canary releases, quick rollback
5. Graceful degradation: if recommendations fail, still show the product page
6. Back up and TEST the restore

SLI (what you measure)  -> % of requests answered under 300 ms without errors
SLO (your goal)         -> 99.9% over 30 days
SLA (a contract)        -> refund if below 99.5%
Error budget = 100% - SLO: the downtime you can "spend" on releases.
```

```figure
type: layers
caption: "Ways to raise it."
items:
  - label: "No single point of failure"
    note: "Two or more of everything."
    icon: server
  - label: "Multiple zones"
    note: "Survive a data center loss."
    icon: cloud
  - label: "Health checks and failover"
    note: "Recover automatically."
    icon: gear
  - label: "Safe deploys"
    note: "Canary and rollback."
    icon: check
```

```figure
type: flow
caption: "A zone fails."
items:
  - label: "Zone A goes down"
    note: "Servers lost."
    icon: warning
  - label: "Health check fails"
    note: "Detected in seconds."
    icon: gear
  - label: "Traffic moves"
    note: "To zone B."
    icon: cloud
  - label: "Service continues"
    note: "Users barely notice."
    icon: check
```

## Common mistakes

- Redundant servers but one shared database as a single point of failure.
- Never testing failover or restores.
- Promising 99.99% without the budget to meet it.

## Try it yourself

Compute the downtime per year of a 99.95% service, and the availability of two 99.5% servers in parallel.
