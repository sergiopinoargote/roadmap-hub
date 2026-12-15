---
title: "Join"
summary: 'Una JOIN combina righe di due tabelle usando una colonna corrispondente. INNER tiene solo le corrispondenze; LEFT tiene ogni riga della tabella di sinistra.'
---

## Metti insieme le tabelle

```sql
-- customers: Ana(1), Luis(2), Eva(3)    orders: (10,cust 1), (11,cust 1), (12,cust 2)

-- INNER JOIN: only customers that have orders
SELECT c.name, o.id
FROM customers c
INNER JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12

-- LEFT JOIN: all customers, even without orders
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
-- Ana 10, Ana 11, Luis 12, Eva NULL

-- Find customers with no orders
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- Eva
```

```figure
type: compare
caption: "INNER o LEFT?"
columns:
  - title: "INNER JOIN"
    items:
      - "Solo righe con corrispondenza"
      - "I clienti senza ordini spariscono"
      - "Il più comune"
  - title: "LEFT JOIN"
    items:
      - "Tutte le righe della tabella di sinistra"
      - "Il lato mancante diventa NULL"
      - "Utile per trovare i vuoti"
```

```figure
type: flow
caption: "Come funziona una join."
items:
  - label: "Tabella sinistra"
    note: "customers."
    icon: database
  - label: "Condizione ON"
    note: "customer_id = id."
    icon: gear
  - label: "Risultato"
    note: "Righe abbinate affiancate."
    icon: check
```

Esistono `RIGHT` e `FULL`, ma di solito si possono riscrivere con `LEFT`. Usa la stessa condizione su colonne indicizzate per join veloci.

## Errori comuni

- Dimenticare la condizione `ON`, che crea un enorme prodotto cartesiano.
- Filtrare la tabella destra in `WHERE` dopo una `LEFT JOIN`, che la trasforma in `INNER JOIN`. Mettilo in `ON`.
- Unire su colonne senza indice.

## Provalo tu stesso

Con clienti e ordini, elenca i clienti senza ordini, poi conta gli ordini per cliente.
