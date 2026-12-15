---
title: "Sicurezza del cloud"
summary: 'Nel cloud la sicurezza è condivisa: il provider protegge la piattaforma e tu proteggi account, impostazioni e dati. La maggior parte delle violazioni sono errori di configurazione.'
---

## La tua parte dell'accordo

```json
// Typical cloud mistakes, and the fix

// 1. A public storage bucket
//    Fix: block public access at the account level; use signed URLs for sharing.

// 2. An IAM policy that allows everything
{ "Effect": "Allow", "Action": "*", "Resource": "*" }          // BAD
{ "Effect": "Allow", "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::my-app-uploads/*" }                // GOOD: one action, one place

// 3. Long-lived access keys on laptops or in code
//    Fix: use roles and short-lived credentials (SSO).

// 4. Root account used daily
//    Fix: lock it with MFA, use named users or roles instead.

// 5. No logs
//    Fix: turn on audit logging (CloudTrail, Cloud Audit Logs) in every region.
```

```figure
type: layers
caption: "Responsabilità condivisa."
items:
  - label: "Provider"
    note: "Data center, hardware, hypervisor."
    icon: cloud
  - label: "Tu"
    note: "Identità, permessi, regole di rete."
    icon: user
  - label: "Tu"
    note: "I tuoi dati, cifratura, codice dell'applicazione."
    icon: database
```

```figure
type: flow
caption: "Primi passi in un nuovo account."
items:
  - label: "MFA su root"
    note: "E smetti di usare root."
    icon: lock
  - label: "Ruoli e minimo privilegio"
    note: "Niente policy jolly."
    icon: user
  - label: "Log di audit attivi"
    note: "In tutte le regioni."
    icon: file
  - label: "Blocca lo storage pubblico"
    note: "A livello di account."
    icon: warning
```

## Errori comuni

- Bucket pubblici e porte di database aperte.
- Chiavi di accesso committate su Git.
- Non rivedere mai chi ha quali permessi.

## Provalo tu stesso

Usa il controllo di sicurezza del tuo provider (Security Hub, Security Command Center o simile) e correggi i tre problemi più gravi.
