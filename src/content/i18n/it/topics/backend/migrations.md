---
title: "Migrazioni dello schema"
summary: 'Una migrazione è uno script versionato che cambia la struttura del database. Mantiene ogni ambiente con la stessa forma del codice.'
---

## Controllo di versione per il database

Non modificare mai a mano un database di produzione. Scrivi ogni modifica come un file di **migrazione** numerato, fai commit e eseguilo automaticamente su ogni ambiente.

```sql
-- migrations/003_add_phone_to_users.sql  (up)
ALTER TABLE users ADD COLUMN phone TEXT;

-- migrations/003_add_phone_to_users.down.sql  (undo)
ALTER TABLE users DROP COLUMN phone;

-- Safe way to rename a column (several releases):
-- 1) add the new column and write to both
-- 2) copy old data into the new column
-- 3) read from the new column
-- 4) drop the old column later
```

```figure
type: flow
caption: "Come vengono eseguite le migrazioni."
items:
  - label: "Scrivi una migrazione"
    note: "Piccola e numerata."
    icon: file
  - label: "Eseguila su dev"
    note: "Provala prima."
    icon: terminal
  - label: "Eseguila in produzione"
    note: "Stesso file, stesso ordine."
    icon: database
  - label: "Registrata"
    note: "Il database ricorda quali sono state eseguite."
    icon: check
```

```figure
type: compare
caption: "Modifica sicura o rischiosa?"
columns:
  - title: "Sicura"
    items:
      - "Aggiungere una colonna nullable"
      - "Aggiungere una tabella"
      - "Aggiungere un indice in modo concorrente"
  - title: "Rischiosa"
    items:
      - "Rinominare o eliminare una colonna"
      - "Cambiare il tipo di una colonna"
      - "Bloccare una tabella enorme"
```

## Errori comuni

- Modificare una migrazione già eseguita. Aggiungine una nuova.
- Eliminare una colonna mentre il vecchio codice la legge ancora.
- Non provare la migrazione con dati di dimensione reale.

## Provalo tu stesso

Scrivi una migrazione che aggiunga un booleano `archived` a `posts` con valore predefinito false, e quella che la annulla.
