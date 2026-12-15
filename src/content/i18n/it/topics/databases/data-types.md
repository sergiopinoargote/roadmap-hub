---
title: "Scegliere i tipi di dati"
summary: 'Ogni colonna ha un tipo. Un buon tipo risparmia spazio, rifiuta dati sbagliati e mantiene i risultati corretti, soprattutto con denaro e date.'
---

## Scegli il tipo giusto

```sql
CREATE TABLE products (
  id         BIGINT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,   -- text with a limit
  price      NUMERIC(10,2) NOT NULL,  -- exact decimals: use for money
  stock      INTEGER DEFAULT 0,       -- whole number
  active     BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  details    JSON                     -- flexible extra data
);

-- Wrong for money: 0.1 + 0.2 = 0.30000000000000004 with FLOAT
-- Right: NUMERIC(10,2) keeps cents exact
```

```figure
type: layers
caption: "Tipi comuni."
items:
  - label: "INTEGER / BIGINT"
    note: "Numeri interi."
    icon: code
  - label: "NUMERIC(p,s)"
    note: "Decimali esatti, per il denaro."
    icon: gear
  - label: "TEXT / VARCHAR"
    note: "Parole."
    icon: file
  - label: "BOOLEAN"
    note: "Vero o falso."
    icon: check
  - label: "TIMESTAMP"
    note: "Data e ora."
    icon: gear
```

```figure
type: compare
caption: "FLOAT o NUMERIC per il denaro?"
columns:
  - title: "FLOAT"
    items:
      - "Veloce, ma approssimato"
      - "Sorprese di arrotondamento"
      - "Va bene per le misure"
  - title: "NUMERIC"
    items:
      - "Decimali esatti"
      - "Centesimi corretti"
      - "Usalo per prezzi e saldi"
```

## Errori comuni

- Salvare le date come testo. Perdi ordinamento e calcoli sulle date.
- Usare `FLOAT` per il denaro.
- Usare `INTEGER` per ID che possono superare i due miliardi. Usa `BIGINT`.

## Provalo tu stesso

Confronta `0.1 + 0.2` come `FLOAT` e come `NUMERIC` nel tuo database.
