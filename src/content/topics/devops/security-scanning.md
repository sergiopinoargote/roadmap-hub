---
title: 'Security scanning'
summary: 'Security scanning finds problems automatically in your code, dependencies, secrets, images and infrastructure files, right in the pipeline, when fixes are cheapest.'
resources:
  - type: docs
    title: 'OWASP Dependency-Check'
    url: https://owasp.org/www-project-dependency-check/
  - type: docs
    title: 'Trivy'
    url: https://trivy.dev/
---

## Shift security left

```yaml
Security scanning in the pipeline ("shift left": find problems early, when they are cheap to fix)

SAST    Static analysis of YOUR code (Semgrep, CodeQL, SonarQube)         finds injection, unsafe functions
SCA     Dependency scanning (Dependabot, Snyk, npm audit, OWASP Dep-Check) known CVEs in libraries
Secrets Leaked keys in code and history (gitleaks, trufflehog)
Image   Container image scan (Trivy, Grype)                                 OS packages and libraries inside
IaC     Terraform/K8s misconfiguration (Checkov, tfsec, Kubescape)        public bucket, open port, root container
DAST    Attack a RUNNING test environment (OWASP ZAP)                      runtime and config problems
SBOM + signing   list what is inside (Syft), sign images (cosign), verify at deploy

# GitHub Actions: a security job
security:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - name: Dependencies
      run: npm audit --audit-level=high
    - name: Secrets
      uses: gitleaks/gitleaks-action@v2
    - name: Code
      uses: github/codeql-action/analyze@v3
    - name: Image
      uses: aquasecurity/trivy-action@master
      with: { image-ref: 'shop:${{ github.sha }}', severity: 'CRITICAL,HIGH', exit-code: '1' }   # fail the build
    - name: IaC
      run: checkov -d infra/ --quiet

Handling findings: block on critical/high with a real fix available; triage the rest with owners and deadlines;
allow documented exceptions with an expiry; keep base images updated automatically; pin dependencies;
avoid alert fatigue by tuning rules. A scan is only useful if people act on its results.
```

```figure
type: layers
caption: "What to scan."
items:
  - label: "Code (SAST)"
    note: "Unsafe patterns."
    icon: code
  - label: "Dependencies (SCA)"
    note: "Known vulnerabilities."
    icon: box
  - label: "Secrets"
    note: "Leaked keys."
    icon: lock
  - label: "Images and IaC"
    note: "Packages and config."
    icon: server
  - label: "Running app (DAST)"
    note: "Test environment."
    icon: globe
```

```figure
type: flow
caption: "In the pipeline."
items:
  - label: "Commit"
    note: "Scans run."
    icon: code
  - label: "Critical found?"
    note: "Build fails."
    icon: warning
  - label: "Fix or accept"
    note: "With owner and expiry."
    icon: user
  - label: "Deploy"
    note: "Only when clean."
    icon: check
```

## Common mistakes

- Scans that run but nobody reads, or reports with hundreds of ignored findings.
- Blocking on everything, so people disable the scanner.
- Scanning once at the end instead of on every change.

## Try it yourself

Run Trivy on one of your images and fix the highest severity issue it reports.
