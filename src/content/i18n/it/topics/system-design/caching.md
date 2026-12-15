---
title: "Caching"
summary: 'Una cache conserva una copia di dati lenti da ottenere, così la prossima risposta è veloce. La parte difficile è tenerla aggiornata.'
---

## Risposte veloci dalla memoria

```javascript
Cache: keep a copy of expensive results close by

Request -> Cache hit?  yes -> return (fast, ~1 ms)
                        no  -> database (slow, ~50 ms) -> store in cache -> return

// Cache-aside pattern (Node + Redis)
async function getUser(id) {
  const key = `user:${id}`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);                       // cache hit
  const user = await db.users.findById(id);              // cache miss
  await redis.set(key, JSON.stringify(user), 'EX', 300); // expire in 5 min (TTL)
  return user;
}
async function updateUser(id, data) {
  await db.users.update(id, data);
  await redis.del(`user:${id}`);                         // invalidate on write
}

Where caches live: browser, CDN, app memory, Redis/Memcached, database buffer.
Hit rate = hits / requests. Aim for 90%+ on hot data.
Eviction: LRU removes the least recently used when full.
"There are only two hard things: cache invalidation and naming things." 
```

```figure
type: flow
caption: "Cache-aside."
items:
  - label: "Richiesta"
    note: "Chiede dati."
    icon: user
  - label: "Controlla la cache"
    note: "Un hit risponde subito."
    icon: box
  - label: "Se manca: database"
    note: "Più lento."
    icon: database
  - label: "Salva e restituisci"
    note: "La prossima volta è veloce."
    icon: check
```

```figure
type: layers
caption: "Dove usare la cache."
items:
  - label: "Browser"
    note: "Il più vicino all'utente."
    icon: browser
  - label: "CDN"
    note: "Vicino all'utente."
    icon: cloud
  - label: "App o Redis"
    note: "Condivisa e veloce."
    icon: server
  - label: "Buffer del database"
    note: "Dentro il DB."
    icon: database
```

## Errori comuni

- Nessuna scadenza (TTL) né invalidazione, così gli utenti vedono dati vecchi.
- Mettere in cache dati diversi per ogni utente sotto una stessa chiave condivisa.
- Una cache stampede: molte richieste ricaricano insieme la stessa chiave scaduta.

## Provalo tu stesso

Aggiungi una cache Redis di 60 secondi a un endpoint lento e confronta i tempi di risposta.
