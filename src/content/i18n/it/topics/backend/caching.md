---
title: "Caching"
summary: 'Una cache conserva una copia di risultati lenti o costosi così la richiesta successiva è veloce. Il difficile è sapere quando la copia è obsoleta.'
---

## Ricorda la risposta

Se molti utenti chiedono gli stessi dati, perché interrogare il database ogni volta? Salva il risultato in una memoria veloce e servi la copia.

```js
const cache = new Map();           // in real apps use Redis

async function getProduct(id) {
  const key = 'product:' + id;

  if (cache.has(key)) return cache.get(key);          // 1. hit

  const product = await db.products.findById(id);     // 2. miss: ask the database
  cache.set(key, product);                            // 3. remember it
  setTimeout(() => cache.delete(key), 60_000);        // expire after 60 s
  return product;
}

async function updateProduct(id, data) {
  await db.products.update(id, data);
  cache.delete('product:' + id);                      // invalidate on change
}
```

```figure
type: flow
caption: "Hit e miss della cache."
items:
  - label: "Richiesta"
    note: "Chiede il prodotto 7."
    icon: browser
  - label: "Cache"
    note: "C'è? Hit: restituisci."
    icon: box
  - label: "Database"
    note: "Miss: recuperalo."
    icon: database
  - label: "Salva"
    note: "Per la prossima volta."
    icon: check
```

```figure
type: layers
caption: "Dove vivono le cache."
items:
  - label: "Browser"
    note: "Header Cache-Control."
    icon: browser
  - label: "CDN"
    note: "Vicino all'utente."
    icon: cloud
  - label: "Memoria dell'app o Redis"
    note: "Condivisa tra server."
    icon: server
  - label: "Database"
    note: "I suoi buffer."
    icon: database
```

"Ci sono solo due cose difficili: invalidare le cache e dare i nomi." Scegli un tempo di scadenza (TTL) e cancella la chiave quando i dati cambiano.

## Errori comuni

- Mettere in cache dati che cambiano spesso o che sono privati per ogni utente.
- Nessuna scadenza, così i dati vecchi vivono per sempre.
- Stampede: molte richieste riempiono insieme la stessa chiave scaduta.

## Provalo tu stesso

Aggiungi una cache di 30 secondi a una funzione lenta. Misura il tempo della prima e della seconda chiamata, poi cancellala all'aggiornamento.
