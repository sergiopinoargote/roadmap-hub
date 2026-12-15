---
title: "Copias de seguridad y recuperación ante desastres"
summary: 'La recuperación ante desastres es el plan para restaurar servicio y datos tras un fallo grave. Define RPO y RTO, elige una estrategia y practica la restauración.'
---

## Planifica para el peor día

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
caption: "Estrategias por velocidad."
items:
  - label: "Backup y restauración"
    note: "La más barata y lenta."
    icon: database
  - label: "Pilot light"
    note: "Lo esencial siempre encendido."
    icon: gear
  - label: "Warm standby"
    note: "Copia completa pequeña."
    icon: server
  - label: "Activo-activo"
    note: "La más rápida y cara."
    icon: cloud
```

```figure
type: flow
caption: "Un desastre."
items:
  - label: "Cae la región"
    note: "Detectado."
    icon: warning
  - label: "Declara el desastre"
    note: "Sigue el runbook."
    icon: file
  - label: "Conmuta (failover)"
    note: "Al sitio de recuperación."
    icon: cloud
  - label: "Verifica y regresa"
    note: "Failback seguro."
    icon: check
```

## Errores comunes

- Backups que nunca se prueban con una restauración real.
- Backups en la misma cuenta y región que producción.
- Sin runbook escrito, y la gente improvisa bajo estrés.

## Pruébalo tú mismo

Elige una app, escribe su RPO y RTO y restaura su base de datos en un entorno de prueba.
