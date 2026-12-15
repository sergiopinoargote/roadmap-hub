---
title: "Database documentali"
summary: 'Un database a documenti salva documenti flessibili simili a JSON. I dati che leggi insieme vivono insieme, senza bisogno di join.'
---

## Salva i dati come si usano

```javascript
// MongoDB: one document holds the whole order, nested
db.orders.insertOne({
  customer: { id: 7, name: 'Ana' },
  items: [
    { sku: 'A1', qty: 2, price: 9.5 },
    { sku: 'B4', qty: 1, price: 20 }
  ],
  status: 'paid',
  createdAt: new Date()
});

// Find
db.orders.find({ status: 'paid', 'items.sku': 'A1' });

// Update one field
db.orders.updateOne({ _id: id }, { $set: { status: 'shipped' } });

// Index to keep it fast
db.orders.createIndex({ 'customer.id': 1 });
```

```figure
type: compare
caption: "Righe o documenti?"
columns:
  - title: "Righe relazionali"
    items:
      - "Colonne fisse"
      - "Dati divisi in molte tabelle"
      - "Join e schema rigido"
  - title: "Documenti"
    items:
      - "Campi flessibili"
      - "Dati annidati in un posto"
      - "Facile cambiare forma"
```

```figure
type: layers
caption: "Buoni usi."
items:
  - label: "Contenuti e cataloghi"
    note: "Elementi con campi diversi."
    icon: file
  - label: "Prodotti che cambiano in fretta"
    note: "Lo schema cambia spesso."
    icon: gear
  - label: "Dati letti insieme"
    note: "Un ordine con i suoi articoli."
    icon: box
```

MongoDB e Firestore sono esempi. I documenti possono comunque essere validati con uno schema, e servono comunque gli indici.

## Errori comuni

- Incorporare dati che crescono senza limite, come ogni commento di un post.
- Duplicare dati e non tenere mai le copie sincronizzate.
- Scegliere i documenti quando servono molte transazioni tra tabelle e report.

## Provalo tu stesso

Modella un catalogo prodotti a documenti: un libro, un telefono e una camicia, ciascuno con campi diversi.
