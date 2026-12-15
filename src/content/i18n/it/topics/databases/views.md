---
title: "Viste e logica memorizzata"
summary: 'Una vista è una query salvata che si comporta come una tabella. Semplifica query complesse e può nascondere colonne che non vuoi condividere.'
---

## Un nome per una query

```sql
-- A view is a saved query
CREATE VIEW active_customers AS
SELECT id, name, email
FROM customers
WHERE active = TRUE;

SELECT * FROM active_customers WHERE name LIKE 'A%';   -- use it like a table

-- Hide sensitive columns: give an app access to the view, not the table
GRANT SELECT ON active_customers TO reporting_user;

-- Materialized view: stores the result, refresh when needed (Postgres)
CREATE MATERIALIZED VIEW monthly_sales AS
SELECT date_trunc('month', created_at) AS month, SUM(total) AS revenue
FROM orders GROUP BY 1;

REFRESH MATERIALIZED VIEW monthly_sales;
```

```figure
type: compare
caption: "Vista o vista materializzata?"
columns:
  - title: "Vista"
    items:
      - "Esegue la query ogni volta"
      - "Sempre aggiornata"
      - "Stesso costo della query"
  - title: "Vista materializzata"
    items:
      - "Salva il risultato"
      - "Veloce da leggere"
      - "Va aggiornata"
```

```figure
type: layers
caption: "Perché usare le viste."
items:
  - label: "Semplicità"
    note: "Nascondono join lunghi."
    icon: code
  - label: "Sicurezza"
    note: "Espongono solo alcune colonne."
    icon: lock
  - label: "Stabilità"
    note: "Mantengono l'interfaccia quando le tabelle cambiano."
    icon: gear
```

## Errori comuni

- Impilare viste su viste finché nessuno capisce la query reale.
- Aspettarsi che una vista normale sia più veloce. Non lo è.
- Dimenticare di aggiornare una vista materializzata.

## Provalo tu stesso

Crea una vista che unisce ordini e clienti e interrogala con un filtro `WHERE`.
