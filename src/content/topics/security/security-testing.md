---
title: 'Security testing'
summary: 'Security testing looks for weaknesses before attackers do. Mix automatic tools in your pipeline with human review.'
resources:
  - type: docs
    title: 'Web Security Testing Guide'
    url: https://owasp.org/www-project-web-security-testing-guide/
  - type: course
    title: 'Web Security Academy'
    url: https://portswigger.net/web-security
---

## Test it like an attacker would

```yaml
# Security testing layers in a pipeline (GitHub Actions idea)
name: security
on: [push, pull_request]
jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm audit --audit-level=high        # dependencies (SCA)
      - run: npx semgrep --config auto .         # code patterns (SAST)
      - run: gitleaks detect --source .          # leaked secrets

# On a running test copy of the app (DAST)
#   OWASP ZAP baseline scan against https://staging.example.com

# By people
#   Code review with a security checklist
#   Periodic penetration test by a professional, with written permission

# ONLY test systems you own or have written permission to test.
```

```figure
type: layers
caption: "Types of testing."
items:
  - label: "SCA"
    note: "Scans your dependencies."
    icon: box
  - label: "SAST"
    note: "Reads your source code."
    icon: code
  - label: "DAST"
    note: "Attacks the running app."
    icon: browser
  - label: "Pen test"
    note: "A person tries to break in."
    icon: user
  - label: "Code review"
    note: "Humans spot logic flaws."
    icon: check
```

```figure
type: compare
caption: "Tools or people?"
columns:
  - title: "Automatic tools"
    items:
      - "Fast and repeatable"
      - "Catch known patterns"
      - "Miss logic and design flaws"
  - title: "Human testers"
    items:
      - "Find creative abuse"
      - "Understand business logic"
      - "Slower and costly"
```

## Common mistakes

- Testing a system without written permission. That can be illegal.
- Running one scan per year instead of on every change.
- Ignoring results because there are too many. Triage by severity.

## Try it yourself

Run OWASP ZAP or Semgrep on a deliberately vulnerable practice app such as OWASP Juice Shop.
