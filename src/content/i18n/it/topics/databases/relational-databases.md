---
title: "Database relazionali"
summary: 'Un database relazionale conserva i dati in tabelle collegate tra loro con chiavi. Ogni dato vive in un solo posto.'
---

## Tabelle che puntano l'una all'altra

Non ripetere il nome del cliente in ogni ordine. Salvalo una volta in `customers` e punta a esso da `orders`. PostgreSQL, MySQL, SQLite e SQL Server funzionano così.

```sql
-- Two related tables instead of one giant table
CREATE TABLE customers (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       NUMERIC(10,2) NOT NULL
);

-- One customer, many orders. The link is customer_id.
SELECT c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id;
```

```figure
type: flow
caption: "Come si relazionano le tabelle."
items:
  - label: "customers"
    note: "Una riga per cliente."
    icon: user
  - label: "orders.customer_id"
    note: "Punta a un cliente."
    icon: database
  - label: "JOIN"
    note: "Le unisce."
    icon: gear
```

```figure
type: compare
caption: "Una tabella grande o tabelle correlate?"
columns:
  - title: "Una tabella grande"
    items:
      - "Dati ripetuti"
      - "Cambiare un nome in molti posti"
      - "Facile che diventi incoerente"
  - title: "Tabelle correlate"
    items:
      - "Ogni dato salvato una volta"
      - "Modifica in un solo posto"
      - "I dati restano coerenti"
```

Le relazioni sono **uno a molti** (cliente a ordini), **molti a molti** (studenti e corsi, tramite una tabella intermedia) e **uno a uno** (rara).

## Errori comuni

- Salvare liste in una sola colonna, come `"1,2,3"`.
- Saltare le chiavi esterne, così compaiono righe orfane.
- Scegliere NoSQL per abitudine quando i dati sono chiaramente relazionali.

## Provalo tu stesso

Progetta le tabelle di una scuola: studenti, corsi e iscrizioni. Quale relazione richiede una tabella intermedia?
