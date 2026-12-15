---
title: 'Secrets management'
summary: 'Secrets such as keys, passwords and tokens must never live in code or images. Keep them in a secrets manager, prefer short-lived identity-based access, rotate them and scan for leaks.'
resources:
  - type: docs
    title: 'What is Vault'
    url: https://developer.hashicorp.com/vault/docs/about-vault/what-is-vault
  - type: docs
    title: 'Secrets management cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
---

## Keep secrets out of code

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
caption: "Safe secret use."
items:
  - label: "Stored in a vault"
    note: "Encrypted and audited."
    icon: lock
  - label: "App has a role"
    note: "Temporary access."
    icon: user
  - label: "Reads at start"
    note: "Not in the image."
    icon: server
  - label: "Rotated regularly"
    note: "Old values die."
    icon: check
```

```figure
type: compare
caption: "Where not and where."
columns:
  - title: "Never"
    items:
      - "Git or Docker images"
      - "Logs and chat"
      - "Client-side code"
  - title: "Instead"
    items:
      - "Secrets manager or vault"
      - "CI secret store"
      - "Identity and OIDC, no static keys"
```

## Common mistakes

- Committing a key and only deleting the file, not rotating the key.
- One shared secret for every environment.
- Printing secrets in CI logs.

## Try it yourself

Install gitleaks as a pre-commit hook and test it with a fake key.
