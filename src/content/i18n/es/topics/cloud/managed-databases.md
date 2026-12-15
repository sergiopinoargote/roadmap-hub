---
title: "Bases de datos gestionadas"
summary: 'Una base de datos gestionada deja que el proveedor cloud se encargue de servidores, parches, copias de seguridad y failover, para que te centres en tu esquema y consultas.'
---

## Deja que el proveedor la opere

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
caption: "Lo que hace el proveedor."
items:
  - label: "Hardware y SO"
    note: "Operados y con parches."
    icon: server
  - label: "Copias de seguridad"
    note: "Automáticas, a un punto en el tiempo."
    icon: database
  - label: "Failover"
    note: "En espera en otra zona."
    icon: cloud
  - label: "Seguridad"
    note: "Cifrado y monitoreo."
    icon: lock
```

```figure
type: compare
caption: "¿Gestionada o por tu cuenta?"
columns:
  - title: "Gestionada"
    items:
      - "Menos trabajo operativo"
      - "Backups y failover incluidos"
      - "Menos control, precio mayor"
  - title: "Propia en una VM"
    items:
      - "Control total"
      - "Hardware más barato"
      - "Tú haces parches, backups y failover"
```

## Errores comunes

- Hacer la base de datos accesible públicamente.
- No probar nunca una restauración desde un backup.
- Demasiadas conexiones de la app sin pooling.

## Pruébalo tú mismo

Crea una base de datos gestionada pequeña en una subred privada y conéctate solo desde un servidor de app.
