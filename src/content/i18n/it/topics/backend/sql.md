---
title: "SQL"
summary: 'SQL è il linguaggio per fare domande a un database relazionale. Descrivi cosa vuoi e il database trova il modo migliore per ottenerlo.'
---

## Chiedi al database

Una query si legge come una frase: seleziona queste colonne, da questa tabella, dove questo è vero, raggruppato e ordinato così.

```sql
SELECT u.name, COUNT(o.id) AS orders, SUM(o.total) AS spent
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.created_at >= '2026-01-01'
GROUP BY u.id, u.name
HAVING SUM(o.total) > 100
ORDER BY spent DESC
LIMIT 10;
```

```figure
type: flow
caption: "Ordine di ragionamento."
items:
  - label: "FROM / JOIN"
    note: "Quali tabelle."
    icon: database
  - label: "WHERE"
    note: "Quali righe."
    icon: gear
  - label: "GROUP BY"
    note: "Crea gruppi."
    icon: box
  - label: "SELECT, ORDER BY"
    note: "Cosa mostrare."
    icon: check
```

```figure
type: compare
caption: "WHERE o HAVING?"
columns:
  - title: "WHERE"
    items:
      - "Filtra le righe"
      - "Viene prima del raggruppamento"
      - "Usalo per condizioni semplici"
  - title: "HAVING"
    items:
      - "Filtra i gruppi"
      - "Viene dopo il raggruppamento"
      - "Usalo con COUNT, SUM, AVG"
```

## Errori comuni

- Costruire query incollando testo dell'utente nella stringa. Usa i parametri.
- `SELECT *` su tabelle grandi. Chiedi solo le colonne che servono.
- Dimenticare `WHERE` in `UPDATE` o `DELETE` e cambiare tutte le righe.

## Provalo tu stesso

Scrivi una query per i 5 clienti con più ordini quest'anno, mostrando nome e conteggio.
