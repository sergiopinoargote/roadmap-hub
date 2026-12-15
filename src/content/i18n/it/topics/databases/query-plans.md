---
title: "Piani di esecuzione"
summary: 'Un piano di query mostra come il database eseguirà il tuo SQL. EXPLAIN te lo fa vedere, così correggi le query lente con prove e non a intuito.'
---

## Guarda dentro la query

```sql
EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 10;

-- Reading it (Postgres):
-- Seq Scan on orders  (cost=0.00..18334.00 rows=5 ...)   <- reads the whole table: slow
--   Filter: (customer_id = 42)
-- Execution Time: 85.2 ms

CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at DESC);

-- Index Scan using idx_orders_cust_date on orders (cost=0.42..8.5 rows=5 ...)
-- Execution Time: 0.09 ms     <- the plan changed, the query is fast
```

```figure
type: flow
caption: "Routine per query lente."
items:
  - label: "Trova quella lenta"
    note: "Da log o monitoraggio."
    icon: warning
  - label: "EXPLAIN ANALYZE"
    note: "Guarda il piano."
    icon: terminal
  - label: "Correggi"
    note: "Indice o riscrittura."
    icon: gear
  - label: "Misura di nuovo"
    note: "Conferma il miglioramento."
    icon: check
```

```figure
type: compare
caption: "Due modi di leggere i dati."
columns:
  - title: "Seq Scan"
    items:
      - "Legge tutta la tabella"
      - "Ok per tabelle piccole"
      - "Campanello d'allarme su quelle grandi"
  - title: "Index Scan"
    items:
      - "Salta alle righe"
      - "Veloce per poche righe"
      - "Richiede un indice utile"
```

Guarda: tipo di scansione, righe stimate contro reali, passaggi di ordinamento e tempo totale.

## Errori comuni

- Ottimizzare senza `EXPLAIN`. Misura prima.
- Provare su una tabella minuscola. I piani cambiano con la dimensione dei dati.
- Aggiungere indici che il planner non usa mai. Tieni aggiornate le statistiche con `ANALYZE`.

## Provalo tu stesso

Esegui `EXPLAIN ANALYZE` su una query, aggiungi un indice e confronta piano e tempo.
