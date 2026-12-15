---
title: "ORM e query builder"
summary: 'Un ORM ti permette di lavorare con le righe del database come oggetti del tuo linguaggio. Scrive gran parte dell''SQL per te e protegge da alcuni errori.'
---

## Oggetti invece di stringhe SQL

Un **ORM** (Object-Relational Mapper) associa le tabelle ai modelli. Chiami metodi come `findUnique` e la libreria costruisce l'SQL, con parametri sicuri.

```js
// Prisma schema
model User {
  id     Int     @id @default(autoincrement())
  email  String  @unique
  orders Order[]
}
model Order {
  id     Int  @id @default(autoincrement())
  total  Int
  user   User @relation(fields: [userId], references: [id])
  userId Int
}

// Code: no SQL strings, and the types are checked
const user = await prisma.user.findUnique({
  where: { email: 'ana@example.com' },
  include: { orders: { where: { total: { gt: 100 } } } },
});
```

```figure
type: flow
caption: "Cosa fa l'ORM."
items:
  - label: "Il tuo codice"
    note: "Chiama un metodo."
    icon: code
  - label: "ORM"
    note: "Costruisce l'SQL."
    icon: gear
  - label: "Database"
    note: "Esegue la query."
    icon: database
  - label: "Oggetti indietro"
    note: "Risultati tipizzati."
    icon: check
```

```figure
type: compare
caption: "ORM o SQL diretto?"
columns:
  - title: "ORM"
    items:
      - "Meno codice ripetuto"
      - "Tipi e migrazioni"
      - "Parametri sicuri di default"
  - title: "SQL diretto"
    items:
      - "Controllo totale"
      - "Il migliore per report complessi"
      - "Devi stare attento all'injection"
```

## Errori comuni

- Il problema N+1: eseguire una query per riga in un ciclo. Usa `include` o un join.
- Caricare tutte le colonne e le righe quando ne servono poche.
- Non leggere mai l'SQL che genera.

## Provalo tu stesso

Attiva il log delle query, esegui un ciclo che carichi utenti e i loro ordini e conta quante query ha inviato. Poi correggilo.
