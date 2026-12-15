---
title: 'Secrets management'
summary: 'Secrets are keys and passwords that unlock systems. Keep them out of code, give them to the app at run time, and rotate them.'
resources:
  - type: docs
    title: 'Secrets management cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
  - type: docs
    title: 'What is Vault'
    url: https://developer.hashicorp.com/vault/docs/about-vault/what-is-vault
---

## Never in the repository

```bash
# Rules for secrets (API keys, DB passwords, tokens)

# 1. Never in Git. Ignore the file and check history
echo ".env" >> .gitignore
git log -p -S"sk_live_" --all              # was one ever committed?

# 2. Local development: .env file, plus a safe example committed
#    .env.example:  DATABASE_URL=postgres://user:pass@localhost/dev
#    code reads:    process.env.DATABASE_URL

# 3. Production: a secrets manager, not files in the repo
#    AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault, Doppler...

# 4. Scan automatically before commits and in CI
gitleaks detect --source .
# pre-commit hook or GitHub secret scanning

# 5. If one leaks: REVOKE and rotate it at once. Deleting the commit is not enough.
```

```figure
type: flow
caption: "Where a secret lives."
items:
  - label: "Secrets manager"
    note: "Stored and encrypted."
    icon: lock
  - label: "Injected at start"
    note: "Environment variable."
    icon: gear
  - label: "App uses it"
    note: "In memory only."
    icon: server
  - label: "Rotated often"
    note: "Old values stop working."
    icon: check
```

```figure
type: compare
caption: "Safe or unsafe places."
columns:
  - title: "Unsafe"
    items:
      - "Source code and Git history"
      - "Chat messages and tickets"
      - "Front-end bundles"
  - title: "Safer"
    items:
      - "Secrets manager"
      - "Environment variables set by the platform"
      - "Short-lived tokens"
```

Anything that reaches the browser is public. Never put a secret key in front-end code.

## Common mistakes

- Committing `.env` and then deleting it. It is still in the history.
- One shared key for every environment.
- Not rotating after a teammate leaves.

## Try it yourself

Run `gitleaks` on one of your repositories and see if it finds anything.
