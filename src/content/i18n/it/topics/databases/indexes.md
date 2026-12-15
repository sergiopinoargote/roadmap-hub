---
title: "Indici"
summary: 'Un indice permette al database di trovare righe velocemente senza leggere tutta la tabella, come l''indice di un libro. Accelera le letture e rallenta un po'' le scritture.'
---

## Trova, non scorrere

```sql
-- Without an index: the database reads every row (full scan)
SELECT * FROM users WHERE email = 'ana@mail.com';

-- Create an index on the column you search by
CREATE INDEX idx_users_email ON users (email);

-- Now it jumps straight to the row (like a book index)

-- Composite index: order matters (left to right)
CREATE INDEX idx_orders_cust_date ON orders (customer_id, created_at);
-- Helps: WHERE customer_id = 5
-- Helps: WHERE customer_id = 5 AND created_at > '2025-01-01'
-- Does NOT help: WHERE created_at > '2025-01-01'  (alone)

-- Unique index = a UNIQUE constraint
CREATE UNIQUE INDEX idx_users_email_u ON users (email);
```

```figure
type: compare
caption: "Senza e con indice."
columns:
  - title: "Senza indice"
    items:
      - "Legge ogni riga"
      - "Più lento al crescere della tabella"
      - "Va bene per tabelle minuscole"
  - title: "Con indice"
    items:
      - "Salta alle righe corrispondenti"
      - "Resta veloce con milioni di righe"
      - "Costa spazio e tempo di scrittura"
```

```figure
type: layers
caption: "Cosa indicizzare."
items:
  - label: "Colonne in WHERE"
    note: "Quelle per cui cerchi."
    icon: code
  - label: "Chiavi esterne"
    note: "Usate nei join."
    icon: database
  - label: "Colonne di ORDER BY"
    note: "Evitano grandi ordinamenti."
    icon: gear
```

## Errori comuni

- Indicizzare ogni colonna. Ogni indice rallenta `INSERT` e `UPDATE`.
- Ordine sbagliato delle colonne in un indice composto.
- Avvolgere la colonna in una funzione, come `WHERE LOWER(email) = ...`, così l'indice non viene usato.

## Provalo tu stesso

Riempi una tabella con 100.000 righe, misura una query senza indice, aggiungine uno e misura di nuovo.
