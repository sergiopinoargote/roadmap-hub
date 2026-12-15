---
title: "Raggruppamento e aggregazione"
summary: 'L''aggregazione trasforma molte righe in un numero: contare, sommare, mediare. GROUP BY crea un risultato per gruppo.'
---

## Riepiloghi

```sql
SELECT COUNT(*)            AS orders,
       SUM(total)          AS revenue,
       AVG(total)          AS average,
       MIN(total)          AS smallest,
       MAX(total)          AS largest
FROM orders;

-- One result row per group
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent
FROM orders
GROUP BY customer_id
ORDER BY spent DESC;

-- WHERE filters rows BEFORE grouping, HAVING filters groups AFTER
SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE created_at >= '2025-01-01'
GROUP BY customer_id
HAVING SUM(total) > 500;
```

```figure
type: flow
caption: "Ordine del lavoro."
items:
  - label: "FROM + WHERE"
    note: "Scegli le righe."
    icon: database
  - label: "GROUP BY"
    note: "Crea gruppi."
    icon: box
  - label: "Aggrega"
    note: "COUNT, SUM, AVG."
    icon: gear
  - label: "HAVING"
    note: "Filtra i gruppi."
    icon: check
```

```figure
type: compare
caption: "WHERE o HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filtra singole righe"
      - "Gira prima del raggruppamento"
      - "Non può usare SUM o COUNT"
  - title: "HAVING"
    items:
      - "Filtra gruppi"
      - "Gira dopo il raggruppamento"
      - "Può usare SUM o COUNT"
```

## Errori comuni

- Selezionare una colonna che non è in `GROUP BY` né aggregata.
- Usare `HAVING` per una condizione che `WHERE` può gestire. `WHERE` è più veloce.
- `COUNT(colonna)` salta i NULL, `COUNT(*)` no.

## Provalo tu stesso

Trova le vendite totali per mese e tieni solo i mesi sopra il limite che scegli.
