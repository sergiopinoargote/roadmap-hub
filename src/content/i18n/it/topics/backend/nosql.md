---
title: "Database NoSQL"
summary: 'I database NoSQL abbandonano le tabelle fisse per altre forme: documenti, coppie chiave-valore, colonne larghe o grafi. Ogni forma si adatta meglio ad alcuni lavori.'
---

## Forme diverse per lavori diversi

NoSQL significa "not only SQL". Questi database conservano i dati in una forma più vicina a come li usa il codice, e molti scalano più facilmente su più server.

```js
// Document store (MongoDB): the order contains its items
{
  "_id": "o-1001",
  "customer": { "id": 7, "name": "Ana" },
  "items": [
    { "sku": "A1", "qty": 2, "price": 1500 },
    { "sku": "B2", "qty": 1, "price": 900 }
  ],
  "status": "paid"
}

// Key-value store (Redis)
SET session:abc123 "{\"userId\":7}" EX 3600
GET session:abc123
```

```figure
type: layers
caption: "Tipi principali."
items:
  - label: "Documento"
    note: "Record simili a JSON (MongoDB)."
    icon: file
  - label: "Chiave-valore"
    note: "Ricerca veloce per chiave (Redis)."
    icon: box
  - label: "Colonna larga"
    note: "Scritture enormi (Cassandra)."
    icon: database
  - label: "Grafo"
    note: "Collegamenti tra cose (Neo4j)."
    icon: globe
```

```figure
type: compare
caption: "Relazionale o NoSQL?"
columns:
  - title: "Relazionale"
    items:
      - "Dati con molte relazioni"
      - "Regole forti e join"
      - "Una scelta sicura di default"
  - title: "NoSQL"
    items:
      - "Dati flessibili o molto grandi"
      - "Accesso semplice per chiave"
      - "Scala su molti server"
```

## Errori comuni

- Scegliere NoSQL perché di moda e poi avere bisogno di join.
- Copiare gli stessi dati in molti documenti senza un piano per aggiornarli.
- Trattare una cache come un database. Può perdere dati.

## Provalo tu stesso

Prendi un blog con post, autori e commenti. Decidi quali parti incorporeresti in un documento e quali terresti separate.
