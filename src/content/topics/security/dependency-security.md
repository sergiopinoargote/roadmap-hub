---
title: 'Dependency security'
summary: 'Most of your app is other people''s code. Keep dependencies few, updated and scanned, because an old library can be the way in.'
resources:
  - type: docs
    title: 'Dependency management'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
  - type: docs
    title: 'OWASP Dependency-Check'
    url: https://owasp.org/www-project-dependency-check/
---

## You ship what you install

```bash
# Find known vulnerabilities in your dependencies
npm audit                      # Node
npm audit fix                  # apply safe updates
pip-audit                      # Python
osv-scanner -r .               # many ecosystems (Google OSV)

# Lock exact versions and commit the lock file
#   package-lock.json, pnpm-lock.yaml, poetry.lock
npm ci                         # install exactly what the lock says (use in CI)

# Automate updates: .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule: { interval: weekly }

# Before adding a package: is it maintained? how many users? a typo-squat?
npm view some-package time.modified maintainers
```

```figure
type: flow
caption: "Healthy dependency habit."
items:
  - label: "Add with care"
    note: "Is it maintained?"
    icon: check
  - label: "Lock versions"
    note: "Commit the lock file."
    icon: file
  - label: "Scan"
    note: "audit in CI."
    icon: terminal
  - label: "Update often"
    note: "Small, regular upgrades."
    icon: gear
```

```figure
type: layers
caption: "Supply-chain risks."
items:
  - label: "Known CVEs"
    note: "Old libraries with public holes."
    icon: warning
  - label: "Typo-squatting"
    note: "A fake package with a near-identical name."
    icon: file
  - label: "Hijacked maintainer"
    note: "A good package turns bad."
    icon: user
  - label: "Install scripts"
    note: "Code that runs on install."
    icon: terminal
```

## Common mistakes

- Never updating because "it works".
- Adding a package for three lines of code.
- Ignoring audit warnings forever instead of triaging them.

## Try it yourself

Run your ecosystem's audit command on a project, and fix or note each finding.
