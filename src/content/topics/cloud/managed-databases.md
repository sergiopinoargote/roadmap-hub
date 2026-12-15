---
title: 'Managed databases'
summary: 'A managed database lets the cloud provider handle servers, patches, backups and failover, so you focus on your schema and queries.'
resources:
  - type: docs
    title: 'Amazon RDS'
    url: https://aws.amazon.com/rds/
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
---

## Let the provider run it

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
caption: "What the provider does."
items:
  - label: "Hardware and OS"
    note: "Run and patched."
    icon: server
  - label: "Backups"
    note: "Automatic, point in time."
    icon: database
  - label: "Failover"
    note: "Standby in another zone."
    icon: cloud
  - label: "Security"
    note: "Encryption and monitoring."
    icon: lock
```

```figure
type: compare
caption: "Managed or self-run?"
columns:
  - title: "Managed"
    items:
      - "Less operations work"
      - "Backups and failover built in"
      - "Less control, higher price"
  - title: "Self-run on a VM"
    items:
      - "Full control"
      - "Cheaper hardware"
      - "You do patching, backups, failover"
```

## Common mistakes

- Making the database publicly accessible.
- Never testing a restore from a backup.
- Too many app connections with no pooling.

## Try it yourself

Create a small managed database in a private subnet and connect to it from an app server only.
