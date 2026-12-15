---
title: "Backup e ripristino"
summary: 'Un backup è una copia dei tuoi dati che puoi ripristinare dopo un errore, un crash o un attacco. Un backup mai testato è solo una speranza.'
---

## La regola 3-2-1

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
caption: "Regola 3-2-1."
items:
  - label: "3 copie"
    note: "I dati vivi più due backup."
    icon: database
  - label: "2 tipi di archiviazione"
    note: "Per esempio disco e cloud."
    icon: box
  - label: "1 fuori sede"
    note: "Lontano dal posto principale."
    icon: cloud
```

```figure
type: compare
caption: "Due modi di fare backup."
columns:
  - title: "Dump completo"
    items:
      - "Tutto il database"
      - "Semplice da ripristinare"
      - "Richiede più tempo e spazio"
  - title: "Continuo (WAL / point-in-time)"
    items:
      - "Ripristini a qualsiasi minuto"
      - "Perdi quasi nulla"
      - "Più configurazione"
```

Due numeri contano: **RPO** (quanti dati puoi perdere) e **RTO** (quanto puoi restare fermo). Decidono il tuo piano.

## Errori comuni

- Non testare mai un ripristino.
- Tenere i backup solo sullo stesso server.
- Non cifrare backup con dati personali.

## Provalo tu stesso

Fai un dump di un database di prova, elimina una tabella e ripristinala in un database nuovo.
