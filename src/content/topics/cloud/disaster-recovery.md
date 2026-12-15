---
title: 'Backup and disaster recovery'
summary: 'Disaster recovery is the plan to restore service and data after a major failure. Define RPO and RTO, choose a strategy, and practice the restore.'
resources:
  - type: docs
    title: 'Disaster recovery on AWS'
    url: https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html
  - type: docs
    title: 'Google Cloud Architecture Framework'
    url: https://cloud.google.com/architecture/framework
---

## Plan for the worst day

```text
Disaster recovery (DR): get back after a big failure (region down, data deleted, ransomware)

RPO (Recovery Point Objective): how much DATA you can lose        "last 15 minutes"
RTO (Recovery Time Objective):  how long you can be DOWN         "back within 1 hour"
Smaller RPO and RTO = more money.

Strategies, from cheapest to fastest
1. Backup and restore   copies stored elsewhere; hours to restore         RTO hours
2. Pilot light          core pieces (database copy) always on, rest off    RTO tens of minutes
3. Warm standby         a smaller full copy running in another region      RTO minutes
4. Active-active        full capacity in two or more regions               RTO near zero, highest cost

Backups: the 3-2-1 rule
3 copies, on 2 different media, 1 offsite (another region or account). Make one immutable.

# Automate and TEST the restore
aws backup start-backup-job --backup-vault-name prod --resource-arn arn:aws:rds:... --iam-role-arn ...
# Quarterly drill: restore into a scratch environment, check data, measure real RTO.

Runbook: who declares a disaster, the steps to fail over, contacts, how to fail back.
A backup you have never restored is only a hope.
```

```figure
type: layers
caption: "Strategies by speed."
items:
  - label: "Backup and restore"
    note: "Cheapest, slowest."
    icon: database
  - label: "Pilot light"
    note: "Core always on."
    icon: gear
  - label: "Warm standby"
    note: "Small full copy."
    icon: server
  - label: "Active-active"
    note: "Fastest, costliest."
    icon: cloud
```

```figure
type: flow
caption: "A disaster."
items:
  - label: "Region fails"
    note: "Detected."
    icon: warning
  - label: "Declare disaster"
    note: "Follow the runbook."
    icon: file
  - label: "Fail over"
    note: "To the recovery site."
    icon: cloud
  - label: "Verify and return"
    note: "Fail back safely."
    icon: check
```

## Common mistakes

- Backups never tested by a real restore.
- Backups in the same account and region as production.
- No written runbook, so people improvise under stress.

## Try it yourself

Pick an app, write its RPO and RTO, and run a restore of its database into a test environment.
