---
title: "Normalizzazione"
summary: 'La normalizzazione organizza le tabelle in modo che ogni dato sia salvato una volta. Evita dati ripetuti e bug negli aggiornamenti.'
---

## Un dato, un posto

```sql
-- BEFORE: one table repeats data and mixes topics
-- orders(id, customer_name, customer_city, product1, product2, product3)

-- 1NF: one value per cell, no repeating columns
-- 2NF: every column depends on the whole key
-- 3NF: columns depend only on the key, not on other columns

-- AFTER: each fact in one place
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT, price NUMERIC(10,2));
CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id));
CREATE TABLE order_items (
  order_id   INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity   INTEGER NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

```figure
type: layers
caption: "Le prime tre forme."
items:
  - label: "1NF"
    note: "Un valore per cella, niente liste."
    icon: file
  - label: "2NF"
    note: "Le colonne dipendono dall'intera chiave."
    icon: lock
  - label: "3NF"
    note: "Le colonne dipendono solo dalla chiave."
    icon: check
```

```figure
type: compare
caption: "Normalizzato o denormalizzato?"
columns:
  - title: "Normalizzato"
    items:
      - "Nessun dato ripetuto"
      - "Aggiornamenti sicuri"
      - "Più join"
  - title: "Denormalizzato"
    items:
      - "Meno join, letture più veloci"
      - "Duplicati da tenere sincronizzati"
      - "Usalo di proposito, es. report"
```

Parti normalizzato. Denormalizza solo quando misuri un vero problema di velocità di lettura.

## Errori comuni

- Colonne come `phone1`, `phone2`, `phone3`. Usa un'altra tabella.
- Salvare un totale calcolato che si disallinea.
- Normalizzare troppo in decine di tabelline che nessuno capisce.

## Provalo tu stesso

Prendi un foglio di ordini con i dati del cliente su ogni riga e dividilo in tabelle normalizzate.
