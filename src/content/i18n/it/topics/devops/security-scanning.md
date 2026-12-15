---
title: "Scansione di sicurezza"
summary: 'La scansione di sicurezza trova problemi automaticamente nel tuo codice, nelle dipendenze, nei segreti, nelle immagini e nei file di infrastruttura, dentro la pipeline, quando correggerli costa meno.'
---

## Sposta la sicurezza a sinistra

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
caption: "Cosa scansionare."
items:
  - label: "Codice (SAST)"
    note: "Schemi non sicuri."
    icon: code
  - label: "Dipendenze (SCA)"
    note: "Vulnerabilità note."
    icon: box
  - label: "Segreti"
    note: "Chiavi trapelate."
    icon: lock
  - label: "Immagini e IaC"
    note: "Pacchetti e configurazione."
    icon: server
  - label: "App in esecuzione (DAST)"
    note: "Ambiente di test."
    icon: globe
```

```figure
type: flow
caption: "Nella pipeline."
items:
  - label: "Commit"
    note: "Partono le scansioni."
    icon: code
  - label: "Trovato un critico?"
    note: "La build fallisce."
    icon: warning
  - label: "Correggi o accetta"
    note: "Con responsabile e scadenza."
    icon: user
  - label: "Distribuisci"
    note: "Solo quando è pulito."
    icon: check
```

## Errori comuni

- Scansioni che girano ma nessuno legge, o report con centinaia di risultati ignorati.
- Bloccare per tutto, così la gente disattiva lo scanner.
- Scansionare una sola volta alla fine invece che a ogni modifica.

## Provalo tu stesso

Esegui Trivy su una delle tue immagini e correggi il problema di severità più alta che segnala.
