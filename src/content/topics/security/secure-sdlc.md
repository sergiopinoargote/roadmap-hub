---
title: 'Secure development lifecycle'
summary: 'A secure SDLC adds small security habits to every step of building software. Fixing a flaw early costs far less than fixing it in production.'
resources:
  - type: docs
    title: 'OWASP SAMM'
    url: https://owasp.org/www-project-samm/
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
---

## Shift security left

```text
Secure SDLC: security in every phase, not only at the end

PLAN      Security requirements and abuse cases ("as an attacker I want to...")
DESIGN    Threat model; choose proven auth, crypto and frameworks
CODE      Secure coding rules, linters, no secrets in Git, peer review
BUILD     Dependency scan, SAST, signed builds, locked versions
TEST      Security tests, DAST, penetration test before big releases
RELEASE   Safe config, least-privilege deploy keys, rollback plan
OPERATE   Monitoring, alerts, patching, incident plan, backups

Cost of a fix: design (cheap) < code < test < production (very expensive)

Pull request checklist
[ ] Input validated and output escaped?
[ ] Permission check on the server?
[ ] No secrets or personal data in logs?
[ ] New dependency reviewed?
```

```figure
type: flow
caption: "Phases with a security task each."
items:
  - label: "Plan"
    note: "Security requirements."
    icon: file
  - label: "Design"
    note: "Threat model."
    icon: box
  - label: "Code"
    note: "Review and linters."
    icon: code
  - label: "Test"
    note: "Scans and tests."
    icon: check
  - label: "Operate"
    note: "Monitor and patch."
    icon: gear
```

```figure
type: compare
caption: "Late or early?"
columns:
  - title: "Security at the end"
    items:
      - "Surprises before launch"
      - "Expensive rewrites"
      - "Pressure to ship anyway"
  - title: "Security in every phase"
    items:
      - "Small, early fixes"
      - "Cheaper"
      - "Team habit"
```

## Common mistakes

- Making one person the "security gate" for every change.
- Long documents nobody reads instead of a short checklist in the pull request.
- Not measuring: track time to fix known vulnerabilities.

## Try it yourself

Add a four-item security checklist to your pull request template.
