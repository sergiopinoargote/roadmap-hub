---
title: "Gestione dei segreti"
summary: 'I segreti sono chiavi e password che aprono sistemi. Tienili fuori dal codice, consegnali all''app a runtime e ruotali.'
---

## Mai nel repository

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
caption: "Dove vive un segreto."
items:
  - label: "Gestore di segreti"
    note: "Salvato e cifrato."
    icon: lock
  - label: "Iniettato all'avvio"
    note: "Variabile d'ambiente."
    icon: gear
  - label: "L'app lo usa"
    note: "Solo in memoria."
    icon: server
  - label: "Ruotato spesso"
    note: "I vecchi valori smettono di funzionare."
    icon: check
```

```figure
type: compare
caption: "Posti sicuri e insicuri."
columns:
  - title: "Insicuri"
    items:
      - "Codice sorgente e cronologia Git"
      - "Messaggi di chat e ticket"
      - "Bundle del frontend"
  - title: "Più sicuri"
    items:
      - "Gestore di segreti"
      - "Variabili d'ambiente impostate dalla piattaforma"
      - "Token di breve durata"
```

Tutto ciò che arriva al browser è pubblico. Non mettere mai una chiave segreta nel codice frontend.

## Errori comuni

- Committare `.env` e poi cancellarlo. Resta nella cronologia.
- Una chiave condivisa per tutti gli ambienti.
- Non ruotare dopo che un collega se ne va.

## Provalo tu stesso

Esegui `gitleaks` su uno dei tuoi repository e guarda se trova qualcosa.
