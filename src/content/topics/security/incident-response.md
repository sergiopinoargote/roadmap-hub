---
title: 'Incident response'
summary: 'An incident is a security event that hurts or could hurt you. A plan made before the crisis lets you act calmly instead of guessing.'
resources:
  - type: docs
    title: 'Managing incidents (SRE book)'
    url: https://sre.google/sre-book/managing-incidents/
  - type: docs
    title: 'CISA'
    url: https://www.cisa.gov/
---

## Plan before the crisis

```text
Incident response checklist (print it, keep it where you can find it)

0. PREPARE (before anything happens)
   - Who is on call? How do we reach them? Where is the runbook?
   - Do we have logs, backups and a way to rotate keys fast?

1. DETECT & TRIAGE
   - What is happening? Since when? How serious? Name an incident lead.

2. CONTAIN
   - Stop the bleeding: disable the account, revoke keys, isolate the server.
   - Keep evidence: snapshot disks, save logs. Do not wipe yet.

3. ERADICATE & RECOVER
   - Remove the cause (patch, close the hole), restore clean data from backup.
   - Rotate every secret that may have been exposed. Watch closely.

4. COMMUNICATE
   - Tell the team, customers and, if the law requires it, the authority.
   - Be factual and quick.

5. LEARN
   - Blameless post-mortem: timeline, root cause, 3 concrete fixes with owners.
```

```figure
type: flow
caption: "Phases."
items:
  - label: "Prepare"
    note: "Plan and practice."
    icon: file
  - label: "Detect"
    note: "Notice it."
    icon: warning
  - label: "Contain"
    note: "Stop the spread."
    icon: lock
  - label: "Recover"
    note: "Clean and restore."
    icon: gear
  - label: "Learn"
    note: "Post-mortem."
    icon: check
```

```figure
type: compare
caption: "With and without a plan."
columns:
  - title: "No plan"
    items:
      - "Panic and guessing"
      - "Evidence destroyed"
      - "Slow, unclear messages"
  - title: "With a plan"
    items:
      - "Clear roles"
      - "Evidence kept"
      - "Fast, honest communication"
```

## Common mistakes

- Wiping the server before saving evidence.
- Hiding the problem from customers longer than the law allows.
- Skipping the post-mortem, so the same incident repeats.

## Try it yourself

Run a 30-minute drill: "a leaked API key was found on GitHub". Write the steps your team would take.
