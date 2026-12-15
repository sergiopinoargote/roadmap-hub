---
title: 'Backups and recovery'
summary: 'A backup is a copy of your data you can restore after a mistake, a crash or an attack. A backup you never tested is only a hope.'
resources:
  - type: docs
    title: 'Backup and restore'
    url: https://www.postgresql.org/docs/current/backup.html
  - type: docs
    title: 'PostgreSQL documentation'
    url: https://www.postgresql.org/docs/current/
---

## The rule of 3-2-1

```bash
# PostgreSQL: logical backup of one database
pg_dump -Fc -f shop_2025-06-01.dump shop

# Restore into a NEW database to test it
createdb shop_restore
pg_restore -d shop_restore shop_2025-06-01.dump

# Automate daily at 03:00 with cron, keep 14 days
0 3 * * * pg_dump -Fc shop > /backups/shop_$(date +\%F).dump && find /backups -mtime +14 -delete

# Then copy it OFF the server (another region or provider)
```

```figure
type: layers
caption: "3-2-1 rule."
items:
  - label: "3 copies"
    note: "The live data plus two backups."
    icon: database
  - label: "2 kinds of storage"
    note: "For example disk and cloud."
    icon: box
  - label: "1 off-site"
    note: "Away from the main place."
    icon: cloud
```

```figure
type: compare
caption: "Two ways to back up."
columns:
  - title: "Full dump"
    items:
      - "Whole database"
      - "Simple to restore"
      - "Takes longer and more space"
  - title: "Continuous (WAL / point-in-time)"
    items:
      - "Restore to any minute"
      - "Loses almost nothing"
      - "More setup"
```

Two numbers matter: **RPO** (how much data you can lose) and **RTO** (how long you can be down). They decide your plan.

## Common mistakes

- Never testing a restore.
- Keeping backups only on the same server.
- Not encrypting backups that contain personal data.

## Try it yourself

Make a dump of a test database, delete a table, and restore it into a new database.
