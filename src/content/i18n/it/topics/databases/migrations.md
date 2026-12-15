---
title: "Migrazioni dello schema"
summary: 'Una migrazione è uno script versionato che cambia la struttura del database. Salvate in Git ed eseguite in ordine, mantengono uguale ogni ambiente.'
---

## Controllo di versione per lo schema

```sql
-- migrations/001_create_users.sql
CREATE TABLE users (
  id    BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

-- migrations/002_add_name.sql
ALTER TABLE users ADD COLUMN name TEXT;

-- Safe way to add a required column to a big table (3 steps, 3 deploys):
-- 1) add the column as NULL-able
ALTER TABLE users ADD COLUMN country TEXT;
-- 2) fill old rows in small batches
UPDATE users SET country = 'ES' WHERE country IS NULL AND id BETWEEN 1 AND 10000;
-- 3) then make it required
ALTER TABLE users ALTER COLUMN country SET NOT NULL;
```

```figure
type: flow
caption: "Come girano le migrazioni."
items:
  - label: "Scrivi lo script"
    note: "001, 002, 003."
    icon: file
  - label: "Commit su Git"
    note: "Revisionato come codice."
    icon: code
  - label: "Esegui in ordine"
    note: "Lo strumento traccia quali sono girate."
    icon: gear
  - label: "Stesso schema ovunque"
    note: "Dev, test, prod."
    icon: check
```

```figure
type: layers
caption: "Strumenti comuni."
items:
  - label: "Prisma, Drizzle"
    note: "JavaScript e TypeScript."
    icon: code
  - label: "Alembic, Django"
    note: "Python."
    icon: code
  - label: "Flyway, Liquibase"
    note: "Java e generici."
    icon: gear
```

## Errori comuni

- Modificare una migrazione già eseguita in produzione. Aggiungine una nuova.
- Bloccare una tabella enorme con una modifica pesante nelle ore di punta.
- Cambiare il database a mano, facendo divergere gli ambienti.

## Provalo tu stesso

Crea due migrazioni per un blog: `posts`, poi una colonna `published_at`. Eseguile da un database vuoto.
