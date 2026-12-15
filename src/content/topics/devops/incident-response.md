---
title: 'Incident response'
summary: 'When something breaks, first restore service, then find the cause. Clear roles, calm communication and a blameless postmortem make teams better after every incident.'
resources:
  - type: docs
    title: 'Managing incidents (SRE book)'
    url: https://sre.google/sre-book/managing-incidents/
  - type: docs
    title: 'SRE workbook'
    url: https://sre.google/workbook/table-of-contents/
---

## Mitigate first

```text
Incident response: restore service first, understand later

Severity: SEV1 (outage, data loss) | SEV2 (major feature broken) | SEV3 (minor, workaround exists)

Roles
Incident Commander (IC)  runs the response, decides, does NOT debug
Operations lead          investigates and fixes
Communications lead      updates the status page, support, stakeholders
Scribe                   keeps a timeline in the incident channel

Steps
1. DETECT     alert or user report
2. TRIAGE     severity? open an incident channel (#inc-2026-02-14-checkout), name the IC
3. MITIGATE   stop the bleeding FIRST: rollback, feature flag off, scale up, fail over, block bad traffic
4. COMMUNICATE  status page now and every 30 min: what is affected, what we are doing, next update time
5. RESOLVE    confirm with metrics that users are OK
6. REVIEW     blameless postmortem within a few days

Quick questions: What changed recently (deploy, config, traffic)? What do the dashboards show? Can we roll back?
Do not: investigate for an hour before rolling back, make several changes at once, work alone in silence.

Postmortem template
- Summary and impact (who, how long, how many)
- Timeline (UTC): detection, key actions, resolution
- Root causes and contributing factors (the system, not a person)
- What went well / badly / luck
- Action items: owner, due date, priority (e.g. add alert, add test, fix runbook)

Measure: time to detect (MTTD), time to restore (MTTR). Practice with game days.
```

```figure
type: flow
caption: "An incident."
items:
  - label: "Detect and triage"
    note: "Severity, open a channel."
    icon: warning
  - label: "Mitigate"
    note: "Rollback or flag off."
    icon: gear
  - label: "Communicate"
    note: "Status page updates."
    icon: user
  - label: "Review"
    note: "Blameless postmortem."
    icon: check
```

```figure
type: layers
caption: "Roles."
items:
  - label: "Incident commander"
    note: "Decides and coordinates."
    icon: user
  - label: "Operations lead"
    note: "Investigates and fixes."
    icon: terminal
  - label: "Communications lead"
    note: "Keeps everyone informed."
    icon: globe
  - label: "Scribe"
    note: "Writes the timeline."
    icon: file
```

## Common mistakes

- Debugging for an hour before rolling back an obvious bad release.
- Making many changes at once, so nobody knows what worked.
- A postmortem that blames a person and has no owned actions.

## Try it yourself

Write a one-page incident checklist for your team, with severities, roles and the first three actions.
