---
title: "Livelli di isolamento"
summary: 'L''isolamento definisce cosa può vedere una transazione mentre altre girano nello stesso momento. I livelli più forti sono più sicuri e un po'' più lenti.'
---

## Due persone, una tabella

Due transazioni girano insieme. Una può vedere le modifiche a metà dell'altra? I livelli di isolamento rispondono a questo.

```sql
-- Postgres: choose the level for a transaction
BEGIN ISOLATION LEVEL REPEATABLE READ;
  SELECT balance FROM accounts WHERE id = 1;   -- 500
  -- another session changes it to 300 and commits
  SELECT balance FROM accounts WHERE id = 1;   -- still 500 here
COMMIT;

-- READ COMMITTED (default in Postgres): the second SELECT would show 300
-- SERIALIZABLE: behaves as if transactions ran one after another;
--               be ready to retry on a serialization error
```

```figure
type: layers
caption: "Livelli, da debole a forte."
items:
  - label: "Read uncommitted"
    note: "Può vedere dati non salvati."
    icon: warning
  - label: "Read committed"
    note: "Solo dati salvati. Predefinito comune."
    icon: check
  - label: "Repeatable read"
    note: "Le stesse righe danno gli stessi valori."
    icon: lock
  - label: "Serializable"
    note: "Come se fosse una alla volta."
    icon: gear
```

```figure
type: compare
caption: "Debole o forte?"
columns:
  - title: "Livelli deboli"
    items:
      - "Più velocità"
      - "Più anomalie"
      - "Va bene per i report"
  - title: "Livelli forti"
    items:
      - "Risultati più sicuri"
      - "Può abortire e richiedere un nuovo tentativo"
      - "Usalo per denaro e magazzino"
```

Anomalie tipiche: **lettura sporca** (vedere dati non salvati), **lettura non ripetibile** (un valore cambia nella stessa transazione), **fantasma** (compaiono righe nuove).

## Errori comuni

- Supporre che il livello predefinito protegga da ogni race condition.
- Usare `SERIALIZABLE` senza codice per ritentare.
- Leggere un valore, calcolare nel codice e poi scrivere, il che nasconde una race. Fallo in una sola istruzione SQL.

## Provalo tu stesso

Apri due terminali e riproduci una lettura non ripetibile in `READ COMMITTED`, poi guardala sparire in `REPEATABLE READ`.
