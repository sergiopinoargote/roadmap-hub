---
title: 'Cost management'
summary: 'Cloud bills grow quietly. Tag resources, set budgets and alerts, right-size, shut down what is idle and use discounts for steady workloads.'
resources:
  - type: docs
    title: 'AWS cost management'
    url: https://aws.amazon.com/aws-cost-management/
  - type: docs
    title: 'What is FinOps'
    url: https://www.finops.org/introduction/what-is-finops/
---

## Watch the meter

```text
Cloud costs: pay-as-you-go can surprise you

Big cost drivers: compute (VMs), data transfer OUT of the cloud, storage that grows forever,
managed databases, idle resources, unused disks and IP addresses

How to control it
1. TAG everything: team, project, environment  ->  see who spends what
2. Set budgets and alerts BEFORE you need them (e.g. alert at 80% of $500/month)
3. Right-size: a 4 vCPU server at 5% load should be 1 vCPU
4. Turn off non-production at night and on weekends
5. Autoscale instead of sizing for the peak
6. Commitments: Savings Plans / Reserved Instances (1 to 3 years) save 30-70% on steady load
7. Spot / preemptible instances for fault-tolerant jobs (up to ~90% cheaper)
8. Storage lifecycle: move old data to cold storage, delete what you do not need
9. Watch data transfer: keep traffic inside one region, use a CDN

# Tag and find idle resources (AWS CLI)
aws ec2 create-tags --resources i-0abc123 --tags Key=team,Value=shop Key=env,Value=dev
aws ec2 describe-volumes --filters Name=status,Values=available   # disks attached to nothing

Practice: FinOps = engineers, finance and product review the bill together every month.
```

```figure
type: flow
caption: "Cost loop."
items:
  - label: "Tag and measure"
    note: "Who spends what."
    icon: file
  - label: "Find waste"
    note: "Idle and oversized."
    icon: warning
  - label: "Optimize"
    note: "Right-size, schedule, commit."
    icon: gear
  - label: "Review monthly"
    note: "Repeat."
    icon: check
```

```figure
type: layers
caption: "Main savings."
items:
  - label: "Right-size"
    note: "Match real usage."
    icon: server
  - label: "Schedule off"
    note: "Nights and weekends."
    icon: gear
  - label: "Commitments"
    note: "Steady load discounts."
    icon: database
  - label: "Spot instances"
    note: "Cheap, interruptible."
    icon: cloud
```

## Common mistakes

- No budget alerts, so the first sign is the invoice.
- Forgetting test environments, unattached disks and old snapshots.
- Ignoring data transfer costs.

## Try it yourself

Create a monthly budget alert in your cloud account and tag one resource by team.
