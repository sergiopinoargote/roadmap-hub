---
title: "Gestione dei segreti"
summary: 'I segreti, come chiavi, password e token, non devono mai stare nel codice né nelle immagini. Tienili in un gestore di segreti, preferisci accessi di breve durata basati sull''identità, ruotali e cerca le fughe.'
---

## Tieni i segreti fuori dal codice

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
caption: "Uso sicuro dei segreti."
items:
  - label: "Conservato in un vault"
    note: "Cifrato e verificato."
    icon: lock
  - label: "L'app ha un ruolo"
    note: "Accesso temporaneo."
    icon: user
  - label: "Legge all'avvio"
    note: "Non è nell'immagine."
    icon: server
  - label: "Ruotato regolarmente"
    note: "I vecchi valori muoiono."
    icon: check
```

```figure
type: compare
caption: "Dove no e dove sì."
columns:
  - title: "Mai"
    items:
      - "Git o immagini Docker"
      - "Log e chat"
      - "Codice lato client"
  - title: "Invece"
    items:
      - "Gestore di segreti o vault"
      - "Archivio segreti della CI"
      - "Identità e OIDC, senza chiavi statiche"
```

## Errori comuni

- Fare commit di una chiave e cancellare solo il file, senza ruotare la chiave.
- Un solo segreto condiviso per tutti gli ambienti.
- Stampare segreti nei log della CI.

## Provalo tu stesso

Installa gitleaks come hook di pre-commit e testalo con una chiave finta.
