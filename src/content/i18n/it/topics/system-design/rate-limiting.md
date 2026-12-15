---
title: "Limitazione delle richieste"
summary: 'Il rate limiting limita quante richieste un client può fare in un periodo. Protegge il sistema da abusi e sovraccarichi.'
---

## Proteggi il sistema

```javascript
Rate limiting: cap how many requests a client can make in a time window

Why: stop abuse and bots, protect the database, share capacity fairly, control cost.

Algorithms
- Fixed window:    100 requests per minute, counter resets (burst at the window edge)
- Sliding window:  smoother, counts the last 60 s exactly
- Token bucket:    tokens refill at a steady rate, a burst can spend saved tokens
- Leaky bucket:    requests leave at a constant rate

// Fixed window with Redis (Node)
async function limit(key, max = 100, windowSec = 60) {
  const n = await redis.incr(`rl:${key}`);
  if (n === 1) await redis.expire(`rl:${key}`, windowSec);
  return n <= max;
}
app.use(async (req, res, next) => {
  const ok = await limit(req.user?.id ?? req.ip);
  if (ok) return next();
  res.set('Retry-After', '60').status(429).json({ error: 'Too many requests' });
});

Good practice: limit per user/API key, stricter on login and expensive routes,
return 429 + Retry-After + remaining-quota headers, keep counters in shared Redis
(not per-server memory), and apply it at the gateway when you can.
```

```figure
type: flow
caption: "Una richiesta limitata."
items:
  - label: "Richiesta"
    note: "Da un utente o IP."
    icon: user
  - label: "Contatore"
    note: "In Redis condiviso."
    icon: database
  - label: "Sotto il limite"
    note: "Prosegui."
    icon: check
  - label: "Sopra il limite"
    note: "429 e Retry-After."
    icon: warning
```

```figure
type: layers
caption: "Algoritmi."
items:
  - label: "Finestra fissa"
    note: "Contatore semplice."
    icon: box
  - label: "Finestra scorrevole"
    note: "Più morbida."
    icon: gear
  - label: "Token bucket"
    note: "Permette piccole raffiche."
    icon: database
  - label: "Leaky bucket"
    note: "Uscita costante."
    icon: cloud
```

## Errori comuni

- Tenere i contatori nella memoria di ogni server, così i limiti si moltiplicano.
- Un limite globale per tutte le rotte, login incluso.
- Rifiutare senza indicazioni; invia 429 e Retry-After.

## Provalo tu stesso

Aggiungi un limite di 5 tentativi di login al minuto per IP e testalo con un ciclo.
