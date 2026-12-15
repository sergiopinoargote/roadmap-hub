---
title: "Nozioni di base su SQL"
summary: 'SQL è il linguaggio per parlare con un database relazionale. Quattro verbi coprono quasi tutto: SELECT, INSERT, UPDATE e DELETE.'
---

## Fai domande al database

Una tabella è come un foglio di calcolo: le colonne sono campi e le righe sono record. SQL dice cosa vuoi, e il database decide come ottenerlo.

```sql
-- Create a table
CREATE TABLE users (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE,
  age   INTEGER
);

-- Insert
INSERT INTO users (name, email, age) VALUES ('Ana', 'ana@mail.com', 28);

-- Read
SELECT name, age FROM users WHERE age >= 18 ORDER BY age DESC LIMIT 10;

-- Update (always with WHERE!)
UPDATE users SET age = 29 WHERE email = 'ana@mail.com';

-- Delete (always with WHERE!)
DELETE FROM users WHERE id = 3;
```

```figure
type: layers
caption: "I quattro comandi principali (CRUD)."
items:
  - label: "INSERT"
    note: "Crea una riga."
    icon: file
  - label: "SELECT"
    note: "Legge righe."
    icon: browser
  - label: "UPDATE"
    note: "Cambia righe."
    icon: gear
  - label: "DELETE"
    note: "Elimina righe."
    icon: warning
```

```figure
type: flow
caption: "Ordine di una SELECT nella tua testa."
items:
  - label: "FROM"
    note: "Quale tabella."
    icon: database
  - label: "WHERE"
    note: "Tieni le righe che corrispondono."
    icon: check
  - label: "SELECT"
    note: "Scegli le colonne."
    icon: code
  - label: "ORDER BY / LIMIT"
    note: "Ordina e taglia."
    icon: gear
```

## Errori comuni

- `UPDATE` o `DELETE` senza `WHERE` cambia tutte le righe.
- Usare `SELECT *` nel codice di produzione invece di nominare le colonne.
- Costruire SQL unendo stringhe con input dell'utente. Usa parametri per evitare l'injection.

## Provalo tu stesso

Crea una tabella `products`, inserisci cinque righe e scrivi una query per le tre più costose.
