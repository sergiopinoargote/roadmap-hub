---
title: "Limitazione delle richieste"
summary: 'Il rate limiting limita quante richieste può fare un client in un periodo. Protegge l''API da abusi e incidenti.'
---

## Rallenta, per favore

Uno script con bug o un attaccante può inviare migliaia di richieste. Un limitatore conta le richieste per client e risponde **429 Too Many Requests** dopo il limite.

```js
import rateLimit from 'express-rate-limit';

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,      // 1 minute
  limit: 100,               // 100 requests per client per window
  standardHeaders: true,    // sends RateLimit-* headers
});

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

app.use('/api', apiLimiter);
app.use('/login', loginLimiter);

// When the limit is hit:
// HTTP 429 Too Many Requests
// Retry-After: 30
```

```figure
type: flow
caption: "Come decide un limitatore."
items:
  - label: "Arriva una richiesta"
    note: "Identifica il client."
    icon: browser
  - label: "Conta nella finestra"
    note: "Confronta con il limite."
    icon: gear
  - label: "Sotto il limite"
    note: "Viene elaborata."
    icon: check
  - label: "Sopra il limite"
    note: "429 e Retry-After."
    icon: warning
```

```figure
type: compare
caption: "Finestra fissa o token bucket?"
columns:
  - title: "Finestra fissa"
    items:
      - "Conta al minuto"
      - "Semplice"
      - "Raffiche ai bordi della finestra"
  - title: "Token bucket"
    items:
      - "I token si ricaricano gradualmente"
      - "Permette brevi raffiche"
      - "Controllo più fluido"
```

## Errori comuni

- Un solo limite globale. Usa limiti più severi per login ed endpoint costosi.
- Identificare i client solo per IP, il che può colpire molti utenti dietro la stessa rete.
- Tenere i contatori in memoria con più server. Usa un archivio condiviso come Redis.

## Provalo tu stesso

Aggiungi un limite di 5 richieste al minuto a un endpoint e chiamalo 7 volte. Leggi il codice di stato e l'header Retry-After.
