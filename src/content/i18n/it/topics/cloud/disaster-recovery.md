---
title: "Backup e disaster recovery"
summary: 'Il disaster recovery è il piano per ripristinare servizio e dati dopo un guasto grave. Definisci RPO e RTO, scegli una strategia e fai pratica con il ripristino.'
---

## Pianifica per il giorno peggiore

```text
Disaster recovery (DR): get back after a big failure (region down, data deleted, ransomware)

RPO (Recovery Point Objective): how much DATA you can lose        "last 15 minutes"
RTO (Recovery Time Objective):  how long you can be DOWN         "back within 1 hour"
Smaller RPO and RTO = more money.

Strategies, from cheapest to fastest
1. Backup and restore   copies stored elsewhere; hours to restore         RTO hours
2. Pilot light          core pieces (database copy) always on, rest off    RTO tens of minutes
3. Warm standby         a smaller full copy running in another region      RTO minutes
4. Active-active        full capacity in two or more regions               RTO near zero, highest cost

Backups: the 3-2-1 rule
3 copies, on 2 different media, 1 offsite (another region or account). Make one immutable.

# Automate and TEST the restore
aws backup start-backup-job --backup-vault-name prod --resource-arn arn:aws:rds:... --iam-role-arn ...
# Quarterly drill: restore into a scratch environment, check data, measure real RTO.

Runbook: who declares a disaster, the steps to fail over, contacts, how to fail back.
A backup you have never restored is only a hope.
```

```figure
type: layers
caption: "Strategie per velocità."
items:
  - label: "Backup e ripristino"
    note: "La più economica e lenta."
    icon: database
  - label: "Pilot light"
    note: "Il nucleo sempre acceso."
    icon: gear
  - label: "Warm standby"
    note: "Piccola copia completa."
    icon: server
  - label: "Active-active"
    note: "La più veloce e costosa."
    icon: cloud
```

```figure
type: flow
caption: "Un disastro."
items:
  - label: "La regione cade"
    note: "Rilevato."
    icon: warning
  - label: "Dichiara il disastro"
    note: "Segui il runbook."
    icon: file
  - label: "Failover"
    note: "Verso il sito di ripristino."
    icon: cloud
  - label: "Verifica e ritorna"
    note: "Failback sicuro."
    icon: check
```

## Errori comuni

- Backup mai testati con un ripristino reale.
- Backup nello stesso account e regione della produzione.
- Nessun runbook scritto, così la gente improvvisa sotto stress.

## Provalo tu stesso

Scegli un'app, scrivi RPO e RTO e ripristina il suo database in un ambiente di test.
