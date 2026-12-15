---
title: "Concorrenza e lock"
summary: 'I lock impediscono a due transazioni di cambiare gli stessi dati insieme. Il lock pessimista aspetta; quello ottimista controlla alla fine.'
---

## Evita di pestarvi i piedi

```sql
-- Pessimistic: lock the row while you work on it
BEGIN;
SELECT stock FROM products WHERE id = 7 FOR UPDATE;   -- others wait here
UPDATE products SET stock = stock - 1 WHERE id = 7;
COMMIT;                                               -- lock released

-- Optimistic: no lock, check a version when saving
UPDATE products
SET stock = 4, version = version + 1
WHERE id = 7 AND version = 12;     -- 0 rows updated => someone else changed it, retry

-- Skip locked rows (job queues)
SELECT id FROM jobs WHERE status = 'new'
ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;
```

```figure
type: compare
caption: "Pessimista o ottimista?"
columns:
  - title: "Pessimista (FOR UPDATE)"
    items:
      - "Blocca prima, lavora dopo"
      - "Gli altri aspettano"
      - "Buono se i conflitti sono comuni"
  - title: "Ottimista (colonna versione)"
    items:
      - "Nessun lock, controllo al salvataggio"
      - "Riprova in caso di conflitto"
      - "Buono se i conflitti sono rari"
```

```figure
type: flow
caption: "Un deadlock."
items:
  - label: "A blocca la riga 1"
    note: "Poi vuole la 2."
    icon: lock
  - label: "B blocca la riga 2"
    note: "Poi vuole la 1."
    icon: lock
  - label: "Entrambi aspettano"
    note: "Nessuno si muove."
    icon: warning
  - label: "Il DB ne abortisce uno"
    note: "Tu riprovi."
    icon: gear
```

Evita i deadlock bloccando sempre le righe nello stesso ordine e tenendo le transazioni brevi.

## Errori comuni

- Leggere un valore e aggiornarlo dopo senza lock né controllo di versione.
- Transazioni lunghe che trattengono lock mentre l'utente pensa.
- Non gestire l'errore di deadlock con un nuovo tentativo.

## Provalo tu stesso

In due terminali, esegui `SELECT ... FOR UPDATE` sulla stessa riga e guarda la seconda aspettare.
