---
title: "Scalabilità orizzontale e verticale"
summary: 'La scalabilità verticale ingrandisce una macchina. Quella orizzontale aggiunge più macchine. L''orizzontale arriva più lontano ma richiede server senza stato.'
---

## Più grande o più numerose?

```javascript
Vertical scaling (scale UP): a bigger machine
   4 CPU, 16 GB   ->   32 CPU, 256 GB
   + Simple, no code change          - Has a ceiling and costs more per unit
   - One machine = one point of failure

Horizontal scaling (scale OUT): more machines
   [App]   ->   [App] [App] [App] [App]  behind a load balancer
   + Almost no ceiling, survives a failed machine
   - Needs stateless apps, shared storage and more operations work

// Stateless means: any server can answer any request
// BAD: user session stored in this server's memory
const sessions = new Map();
// GOOD: session in a shared store (Redis) or in a signed token (JWT)
await redis.set(`session:${id}`, JSON.stringify(data), 'EX', 3600);

Rule of thumb: scale up first (easy), design to scale out when you approach the limit.
```

```figure
type: compare
caption: "Su o in larghezza?"
columns:
  - title: "Verticale (su)"
    items:
      - "Semplice, senza cambiare codice"
      - "L'hardware ha un limite"
      - "Punto unico di guasto"
  - title: "Orizzontale (in larghezza)"
    items:
      - "Crescita quasi illimitata"
      - "Sopravvive al guasto di una macchina"
      - "Richiede progetto senza stato"
```

```figure
type: flow
caption: "Scalare in larghezza."
items:
  - label: "Utenti"
    note: "Molte richieste."
    icon: user
  - label: "Load balancer"
    note: "Le distribuisce."
    icon: gear
  - label: "Molti server app"
    note: "Copie identiche."
    icon: server
  - label: "Database o cache condivisi"
    note: "Un'unica verità."
    icon: database
```

## Errori comuni

- Tenere le sessioni nella memoria di un solo server.
- Scalare l'app dimenticando che il database è il collo di bottiglia.
- Scalare prima di misurare cosa è lento.

## Provalo tu stesso

Rendi senza stato una piccola app spostando le sessioni in Redis ed esegui due copie.
