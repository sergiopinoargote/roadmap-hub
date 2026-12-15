---
title: "Responsabilità condivisa"
summary: 'Nel cloud il provider protegge l''infrastruttura e tu proteggi ciò che costruisci sopra: dati, accessi, configurazione e codice.'
---

## Chi protegge cosa

```text
Shared responsibility model: the provider secures THE CLOUD, you secure WHAT YOU PUT IN IT

Provider is responsible for                 You are responsible for
Physical data centers, power, cooling       Your data and who can access it
Hardware, network, hypervisor               Identity and access (IAM, MFA, keys)
Managed service software and its patches    Network rules (security groups, public access)
                                            Guest OS patches (on VMs), your app code
                                            Encryption settings, backups choices, logging

It shifts with the service model
- IaaS (VM):          you patch the OS, firewall, app
- PaaS:               provider patches OS and runtime; you secure code, config, data
- SaaS:               provider runs the app; you manage users, sharing and data

Most cloud breaches are CUSTOMER misconfigurations, not provider hacks:
[ ] A storage bucket made public          [ ] Database open to 0.0.0.0/0
[ ] Access keys in git                    [ ] Admin rights for everyone
[ ] No MFA on the root account            [ ] Logs turned off

# Find public buckets or open ports automatically
Use the provider's config checkers (AWS Config, Security Hub, Defender for Cloud) and scan IaC in CI.
```

```figure
type: compare
caption: "Due metà."
columns:
  - title: "Provider"
    items:
      - "Data center e hardware"
      - "Rete e virtualizzazione"
      - "Software dei servizi gestiti"
  - title: "Tu"
    items:
      - "Dati e controllo degli accessi"
      - "Configurazione e regole di rete"
      - "Il tuo codice e le patch del SO"
```

```figure
type: layers
caption: "Cambia in base al modello."
items:
  - label: "SaaS"
    note: "Gestisci utenti e dati."
    icon: browser
  - label: "PaaS"
    note: "Gestisci codice e config."
    icon: code
  - label: "IaaS"
    note: "Gestisci anche il SO."
    icon: server
```

## Errori comuni

- Dare per scontato che il provider mantenga privati i tuoi dati di default.
- Un bucket pubblico o una porta di database aperta.
- Nessuna MFA e nessun log di audit.

## Provalo tu stesso

Elenca cinque impostazioni di sicurezza che controlli nel tuo account cloud e verificale oggi.
