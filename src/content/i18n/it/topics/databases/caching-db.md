---
title: "Cache dei risultati delle query"
summary: 'Una cache tiene le risposte popolari in memoria veloce così il database lavora meno. La parte difficile è mantenere aggiornati i dati in cache.'
---

## Ricorda le risposte

```javascript
// Cache-aside with Redis (Node.js)
async function getProduct(id) {
  const key = `product:${id}`;

  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);          // hit: fast

  const product = await db.query('SELECT * FROM products WHERE id = $1', [id]);   // miss
  await redis.set(key, JSON.stringify(product), { EX: 300 });   // expire in 5 min
  return product;
}

async function updateProduct(id, data) {
  await db.query('UPDATE products SET name = $2 WHERE id = $1', [id, data.name]);
  await redis.del(`product:${id}`);               // invalidate so nobody reads old data
}
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "L'app chiede alla cache"
    note: "Redis o memoria."
    icon: gear
  - label: "Hit"
    note: "Restituisce subito."
    icon: check
  - label: "Miss"
    note: "Chiede al database."
    icon: database
  - label: "Salva in cache"
    note: "Con un tempo di scadenza."
    icon: box
```

```figure
type: compare
caption: "Fresco o veloce?"
columns:
  - title: "Scadenza breve"
    items:
      - "Dati più freschi"
      - "Più carico sul database"
      - "Buono per dati che cambiano in fretta"
  - title: "Scadenza lunga"
    items:
      - "Meno query al database"
      - "Rischio di dati vecchi"
      - "Buono per dati che cambiano poco"
```

Frase famosa: in informatica ci sono solo due cose difficili, e l'invalidazione della cache è una di esse. Imposta sempre una scadenza come rete di sicurezza.

## Errori comuni

- Usare la cache senza scadenza né invalidazione.
- Mettere in cache dati diversi per utente sotto un'unica chiave condivisa.
- Colpire il database tutto insieme quando scade una chiave popolare (una "stampede").

## Provalo tu stesso

Aggiungi una cache a un endpoint lento, misura il tempo di risposta con e senza, e invalidala all'aggiornamento.
