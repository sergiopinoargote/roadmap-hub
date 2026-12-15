---
title: "Database gestiti"
summary: 'Un database gestito lascia al provider cloud server, patch, backup e failover, così ti concentri su schema e query.'
---

## Lascia che lo gestisca il provider

```bash
Managed databases (RDS, Cloud SQL, Azure SQL, DynamoDB, Firestore...)
The provider runs the hardware, the OS, installs patches, takes backups and handles failover.
You focus on schema, queries and data.

What you get
- Automated backups + point-in-time restore (go back to 10:42 yesterday)
- Multi-AZ standby with automatic failover
- Read replicas for read scale
- Encryption at rest and in transit, monitoring, minor version upgrades
- Easy resize (more CPU, RAM, storage)

# Create a PostgreSQL database (AWS CLI)
aws rds create-db-instance --db-instance-identifier shop-db \
  --engine postgres --db-instance-class db.t4g.medium --allocated-storage 50 \
  --multi-az --storage-encrypted --backup-retention-period 7 \
  --no-publicly-accessible --manage-master-user-password --master-username app

Checklist
[ ] Private subnet, NOT public; only the app's security group may connect
[ ] Secret in a secrets manager, rotated; app connects with TLS
[ ] Backup retention set; restore tested
[ ] Connection pooling (RDS Proxy / pgbouncer): many small servers can exhaust connections
[ ] Alerts: CPU, free storage, connections, replica lag
Trade-offs: less control (no OS access, limited extensions), costs more than DIY, vendor features lock-in.
```

```figure
type: layers
caption: "Cosa fa il provider."
items:
  - label: "Hardware e SO"
    note: "Gestiti e aggiornati."
    icon: server
  - label: "Backup"
    note: "Automatici, a un punto nel tempo."
    icon: database
  - label: "Failover"
    note: "Standby in un'altra zona."
    icon: cloud
  - label: "Sicurezza"
    note: "Cifratura e monitoraggio."
    icon: lock
```

```figure
type: compare
caption: "Gestito o in proprio?"
columns:
  - title: "Gestito"
    items:
      - "Meno lavoro operativo"
      - "Backup e failover inclusi"
      - "Meno controllo, prezzo maggiore"
  - title: "In proprio su una VM"
    items:
      - "Pieno controllo"
      - "Hardware più economico"
      - "Fai tu patch, backup e failover"
```

## Errori comuni

- Rendere il database accessibile pubblicamente.
- Non testare mai un ripristino da backup.
- Troppe connessioni dall'app senza pooling.

## Provalo tu stesso

Crea un piccolo database gestito in una subnet privata e connettiti solo da un server app.
