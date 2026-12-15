---
title: "Escaneo de seguridad"
summary: 'El escaneo de seguridad encuentra problemas automáticamente en tu código, dependencias, secretos, imágenes y archivos de infraestructura, dentro del pipeline, cuando arreglarlos es más barato.'
---

## Mueve la seguridad hacia la izquierda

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
caption: "Qué escanear."
items:
  - label: "Código (SAST)"
    note: "Patrones inseguros."
    icon: code
  - label: "Dependencias (SCA)"
    note: "Vulnerabilidades conocidas."
    icon: box
  - label: "Secretos"
    note: "Claves filtradas."
    icon: lock
  - label: "Imágenes e IaC"
    note: "Paquetes y configuración."
    icon: server
  - label: "App en ejecución (DAST)"
    note: "Entorno de pruebas."
    icon: globe
```

```figure
type: flow
caption: "En el pipeline."
items:
  - label: "Commit"
    note: "Se ejecutan los escaneos."
    icon: code
  - label: "¿Hallazgo crítico?"
    note: "El build falla."
    icon: warning
  - label: "Arregla o acepta"
    note: "Con responsable y caducidad."
    icon: user
  - label: "Despliega"
    note: "Solo cuando está limpio."
    icon: check
```

## Errores comunes

- Escaneos que corren pero nadie lee, o informes con cientos de hallazgos ignorados.
- Bloquear por todo, y la gente desactiva el escáner.
- Escanear una sola vez al final en vez de en cada cambio.

## Pruébalo tú mismo

Ejecuta Trivy sobre una de tus imágenes y arregla el problema de mayor severidad que reporte.
