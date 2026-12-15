---
title: 'CI/CD pipelines'
summary: 'CI/CD builds, tests and deploys your code automatically on every change, so releases become small, frequent and low-risk.'
resources:
  - type: docs
    title: 'GitHub Actions'
    url: https://docs.github.com/en/actions
  - type: docs
    title: 'Google Cloud DevOps'
    url: https://cloud.google.com/devops
---

## From commit to production

```yaml
CI/CD: automate build, test and release

CI  Continuous Integration: every push is built and tested automatically (merge small, merge often)
CD  Continuous Delivery:    every passing build can be released with one click
    Continuous Deployment:  every passing build is released automatically

Pipeline: commit -> build -> unit tests -> lint/security scan -> package (image) -> deploy staging
          -> integration tests -> deploy production -> smoke test

# .github/workflows/ci.yml  (GitHub Actions)
name: ci
on:
  pull_request:
  push: { branches: [main] }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production         # can require manual approval
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh
        env: { DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }} }

Rules of a good pipeline: fast (under ~10 min), reliable (fix flaky tests), the same artifact
moves through all stages (build once, deploy many), secrets in the CI secret store,
fail the build on test or security failures, easy rollback.
```

```figure
type: flow
caption: "A pipeline."
items:
  - label: "Commit"
    note: "Push or pull request."
    icon: code
  - label: "Build and test"
    note: "Automatic checks."
    icon: gear
  - label: "Package"
    note: "One artifact."
    icon: box
  - label: "Deploy"
    note: "Staging then production."
    icon: cloud
```

```figure
type: compare
caption: "Delivery or deployment?"
columns:
  - title: "Continuous delivery"
    items:
      - "Always releasable"
      - "A person approves release"
      - "Good for regulated teams"
  - title: "Continuous deployment"
    items:
      - "Every green build goes live"
      - "No manual step"
      - "Needs strong tests and monitoring"
```

## Common mistakes

- Slow, flaky pipelines that people learn to ignore.
- Rebuilding for each environment instead of promoting one artifact.
- Secrets printed in logs or stored in the repository.

## Try it yourself

Create a workflow that runs lint and tests on each pull request and blocks merging on failure.
