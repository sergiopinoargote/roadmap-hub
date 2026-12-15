---
title: 'Deployment strategies'
summary: 'Deployment strategies decide how a new version reaches users: rolling, blue-green, canary and feature flags. Choose by how much risk and cost you accept.'
resources:
  - type: article
    title: 'Blue-green deployment'
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
  - type: article
    title: 'Canary release'
    url: https://martinfowler.com/bliki/CanaryRelease.html
---

## Release without breaking users

```text
Deployment strategies: release without breaking users

Recreate       stop old, start new            simplest, has DOWNTIME
Rolling        replace instances a few at a time   no downtime; old and new run together briefly
Blue-green     two full environments: blue (live), green (new). Switch traffic at once; rollback = switch back
               + instant rollback, easy testing     - double the resources
Canary         send 1% -> 5% -> 25% -> 100% of traffic to the new version, watching errors and latency
               + limits the blast radius            - needs good metrics and routing
A/B testing    split users to compare BEHAVIOR (a product test, not only a safety measure)
Feature flags  ship the code OFF, turn the feature on later for chosen users; separate deploy from release

# Canary with Kubernetes + a service mesh / ingress (weights)
  stable: shop:1.4  weight 95
  canary: shop:1.5  weight 5

# Feature flag in code
if (flags.isEnabled('new-checkout', { userId })) { return newCheckout(); }
return oldCheckout();

Database changes: use EXPAND / CONTRACT so old and new code both work
1. Add the new column (nullable)  2. Deploy code that writes both  3. Backfill  4. Switch reads
5. Remove the old column in a later release.  Never rename or drop in the same release as the code change.

Always have: health checks, automatic rollback on error spikes, a tested manual rollback,
and the same artifact in every environment. Deploy small changes often: smaller changes are safer.
```

```figure
type: layers
caption: "Strategies."
items:
  - label: "Recreate"
    note: "Simple, has downtime."
    icon: warning
  - label: "Rolling"
    note: "Replace a few at a time."
    icon: gear
  - label: "Blue-green"
    note: "Switch between two environments."
    icon: cloud
  - label: "Canary"
    note: "Slowly increase traffic."
    icon: check
  - label: "Feature flags"
    note: "Deploy off, release later."
    icon: box
```

```figure
type: flow
caption: "A canary release."
items:
  - label: "Deploy new version"
    note: "Alongside the old."
    icon: server
  - label: "Send 5% of traffic"
    note: "Watch errors and latency."
    icon: gear
  - label: "Healthy?"
    note: "Increase gradually."
    icon: check
  - label: "Problem?"
    note: "Roll back at once."
    icon: warning
```

## Common mistakes

- A database change that the old version cannot read, which blocks rollback.
- No metrics, so a canary cannot tell good from bad.
- Having no tested rollback plan.

## Try it yourself

Describe how you would release a new checkout page to 5% of users with a feature flag and a way back.
