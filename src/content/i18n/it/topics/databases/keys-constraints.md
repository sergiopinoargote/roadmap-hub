---
title: "Chiavi e vincoli"
summary: 'Le chiavi identificano le righe e collegano le tabelle. I vincoli sono regole che il database fa rispettare perché i dati sbagliati non entrino.'
---

## Lascia che il database protegga i tuoi dati

```sql
CREATE TABLE courses (
  id    INTEGER PRIMARY KEY,
  title TEXT NOT NULL
);

CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  grade      INTEGER CHECK (grade BETWEEN 0 AND 10),
  PRIMARY KEY (student_id, course_id)      -- one enrollment per pair
);

-- The database now refuses:
INSERT INTO enrollments VALUES (999, 1, 8);   -- no such student: FK error
INSERT INTO enrollments VALUES (1, 1, 15);    -- grade out of range: CHECK error
```

```figure
type: layers
caption: "Vincoli principali."
items:
  - label: "PRIMARY KEY"
    note: "Id univoco di una riga."
    icon: lock
  - label: "FOREIGN KEY"
    note: "Deve corrispondere a una riga altrove."
    icon: database
  - label: "UNIQUE"
    note: "Nessun duplicato."
    icon: check
  - label: "NOT NULL"
    note: "Il valore è obbligatorio."
    icon: warning
  - label: "CHECK"
    note: "Una regola personalizzata."
    icon: gear
```

```figure
type: compare
caption: "Validare nel codice o nel database?"
columns:
  - title: "Solo nel codice"
    items:
      - "Un'altra app può saltarlo"
      - "I bug lasciano entrare dati sbagliati"
      - "Difficile da trovare dopo"
  - title: "Anche vincoli"
    items:
      - "Sempre applicati"
      - "Ultima linea di difesa"
      - "Schema che si documenta da solo"
```

## Errori comuni

- Niente chiavi esterne "per velocità" e poi righe orfane.
- Usare un'email come chiave primaria. Può cambiare; usa un id separato.
- Dimenticare il comportamento di `ON DELETE` e ricevere errori o cascate accidentali.

## Provalo tu stesso

Aggiungi `UNIQUE` all'email e un `CHECK` all'età, poi prova a inserire righe sbagliate e leggi gli errori.
