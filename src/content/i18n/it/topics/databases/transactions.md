---
title: "Transazioni e ACID"
summary: 'Una transazione raggruppa più passaggi in un''unità: avvengono tutti o nessuno. Così i dati restano corretti quando qualcosa fallisce.'
---

## Tutto o niente

Immagina un bonifico. Se il denaro esce dal conto 1 ma il server si blocca prima di arrivare al conto 2, il denaro sparisce. Una transazione lo evita.

```sql
-- Move 100 from account 1 to account 2: both steps or none
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;          -- make it permanent

-- If something fails in the middle:
ROLLBACK;        -- undo everything since BEGIN
```

```figure
type: layers
caption: "ACID: le quattro promesse."
items:
  - label: "Atomicità"
    note: "Tutti i passaggi o nessuno."
    icon: check
  - label: "Coerenza"
    note: "Le regole restano valide."
    icon: lock
  - label: "Isolamento"
    note: "Il lavoro parallelo non si mescola."
    icon: gear
  - label: "Durabilità"
    note: "Ciò che è confermato sopravvive a un crash."
    icon: database
```

```figure
type: flow
caption: "Vita di una transazione."
items:
  - label: "BEGIN"
    note: "Inizia."
    icon: terminal
  - label: "Passaggi"
    note: "Diverse modifiche."
    icon: code
  - label: "COMMIT"
    note: "Salva tutto."
    icon: check
  - label: "ROLLBACK"
    note: "O annulla tutto."
    icon: warning
```

## Errori comuni

- Fare modifiche collegate senza una transazione.
- Tenere una transazione aperta a lungo, trattenendo i blocchi.
- Chiamare un'API esterna lenta dentro una transazione.

## Provalo tu stesso

Fai il bonifico qui sopra e ripetilo, ma con `ROLLBACK` dopo il primo `UPDATE`. Controlla i saldi.
