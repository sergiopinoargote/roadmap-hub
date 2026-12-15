---
title: 'CI/CD'
summary: 'CI runs your checks on every change. CD ships the change to users automatically when the checks pass.'
resources:
  - type: docs
    title: 'GitHub Actions'
    url: https://docs.github.com/en/actions
  - type: docs
    title: 'Twelve-factor app'
    url: https://12factor.net/
---

## A robot that checks and ships

**Continuous Integration** builds and tests every pull request. **Continuous Delivery** (or Deployment) releases a passing change with no manual steps.

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

```figure
type: flow
caption: "The pipeline."
items:
  - label: "Push code"
    note: "To a branch."
    icon: code
  - label: "Build and test"
    note: "Automatic checks."
    icon: gear
  - label: "Review and merge"
    note: "Only if green."
    icon: check
  - label: "Deploy"
    note: "Release to users."
    icon: cloud
```

```figure
type: compare
caption: "By hand or pipeline?"
columns:
  - title: "By hand"
    items:
      - "Steps get forgotten"
      - "Different on every laptop"
      - "Scary releases"
  - title: "Pipeline"
    items:
      - "Same steps every time"
      - "Fast feedback"
      - "Small, calm releases"
```

## Common mistakes

- Slow pipelines that people learn to ignore.
- Secrets written in the workflow file. Use the secret store.
- Deploying with no way to roll back.

## Try it yourself

Add a workflow to a repo that runs your tests on every pull request, then open a PR with a failing test and watch it block.
