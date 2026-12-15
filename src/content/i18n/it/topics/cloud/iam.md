---
title: "Gestione di identità e accessi"
summary: 'IAM controlla chi può fare cosa su quale risorsa. Dai a ogni persona e servizio solo i permessi necessari, usa ruoli invece di chiavi di lunga durata e attiva l''MFA.'
---

## Privilegio minimo

```json
IAM (Identity and Access Management): who can do what on which resource

Pieces
- Principal: a user, a group, or a ROLE (an identity that code or services assume)
- Policy: JSON rules (allow / deny, actions, resources)
- Least privilege: grant only what is needed, nothing more

// Policy: read objects in ONE bucket, nothing else
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::myshop-assets/*"
  }]
}

Good habits
1. Do not use the root account for daily work; protect it with MFA and lock it away
2. People: single sign-on + MFA. Groups for permissions, not per-person grants
3. Apps: use ROLES (temporary credentials), never long-lived access keys in code
4. Start with no access, add permissions as needed; review unused ones
5. Separate accounts for prod and dev
6. Turn on audit logs (CloudTrail) and alert on suspicious actions

# Leaked key? Disable it at once, rotate, check the audit log.
Explicit Deny always wins over Allow.
```

```figure
type: flow
caption: "Una decisione di accesso."
items:
  - label: "Principal"
    note: "Utente o ruolo."
    icon: user
  - label: "Azione su una risorsa"
    note: "Leggere un bucket."
    icon: cloud
  - label: "Controllo della policy"
    note: "Consenti o nega."
    icon: lock
  - label: "Risultato"
    note: "Concesso o rifiutato."
    icon: check
```

```figure
type: layers
caption: "Buone abitudini."
items:
  - label: "MFA e SSO"
    note: "Proteggono le persone."
    icon: lock
  - label: "Ruoli per le app"
    note: "Credenziali temporanee."
    icon: gear
  - label: "Privilegio minimo"
    note: "Solo il necessario."
    icon: check
  - label: "Log di audit"
    note: "Vedere chi ha fatto cosa."
    icon: file
```

## Errori comuni

- Usare l'account root o permessi admin per tutto.
- Chiavi di accesso scritte nel codice o salvate in git.
- Permessi jolly come tutte le azioni su tutte le risorse.

## Provalo tu stesso

Scrivi una policy che consente a un'app di leggere un solo bucket di archiviazione e collegala a un ruolo.
