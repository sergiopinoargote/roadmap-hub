---
title: "Gestión de secretos"
summary: 'Los secretos, como claves, contraseñas y tokens, nunca deben estar en código ni imágenes. Guárdalos en un gestor de secretos, prefiere acceso de corta vida basado en identidad, rótalos y busca fugas.'
---

## Saca los secretos del código

```yaml
Secrets: passwords, API keys, tokens, certificates, private keys

Never in: git, Docker images, chat, tickets, logs, client-side code.
If one leaks: REVOKE and ROTATE it immediately, then check the audit logs. Removing it from git history is not enough.

Where to keep them
- Secrets manager / vault: AWS Secrets Manager, Google Secret Manager, Azure Key Vault, HashiCorp Vault
- CI/CD secret store (GitHub Actions secrets, masked in logs)
- Kubernetes Secrets (encrypt at rest; use External Secrets / Sealed Secrets / SOPS for GitOps)

# App reads a secret at start-up (AWS, Node)
const { SecretString } = await sm.send(new GetSecretValueCommand({ SecretId: 'prod/shop/db' }));
const db = JSON.parse(SecretString);

# Prefer identity over passwords: the app's ROLE gets temporary credentials, no static key at all
# GitHub Actions to AWS with OIDC (no stored keys)
permissions: { id-token: write, contents: read }
steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with: { role-to-assume: arn:aws:iam::123456789012:role/deploy, aws-region: eu-west-1 }

# Encrypted file in git with SOPS
sops --encrypt --age age1xyz... secrets.yaml > secrets.enc.yaml

Practices: least privilege per secret, short-lived credentials, automatic rotation (e.g. every 90 days),
separate secrets per environment, audit who read what, scan repos for leaks (gitleaks, trufflehog,
GitHub secret scanning, pre-commit hook), never print secrets (mask in logs, avoid `set -x`).
```

```figure
type: flow
caption: "Uso seguro de secretos."
items:
  - label: "Guardado en una bóveda"
    note: "Cifrado y auditado."
    icon: lock
  - label: "La app tiene un rol"
    note: "Acceso temporal."
    icon: user
  - label: "Lee al iniciar"
    note: "No está en la imagen."
    icon: server
  - label: "Rotado con regularidad"
    note: "Los valores viejos mueren."
    icon: check
```

```figure
type: compare
caption: "Dónde no y dónde sí."
columns:
  - title: "Nunca"
    items:
      - "Git o imágenes Docker"
      - "Logs y chat"
      - "Código del lado del cliente"
  - title: "En su lugar"
    items:
      - "Gestor de secretos o bóveda"
      - "Almacén de secretos de CI"
      - "Identidad y OIDC, sin claves estáticas"
```

## Errores comunes

- Hacer commit de una clave y solo borrar el archivo, sin rotar la clave.
- Un solo secreto compartido para todos los entornos.
- Imprimir secretos en los logs de CI.

## Pruébalo tú mismo

Instala gitleaks como hook de pre-commit y pruébalo con una clave falsa.
