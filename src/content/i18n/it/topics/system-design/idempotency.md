---
title: "Idempotenza e nuovi tentativi"
summary: 'Un''operazione idempotente dà lo stesso risultato, non importa quante volte la ripeti. Rende sicuri i nuovi tentativi, vitale quando le reti falliscono.'
---

## Sicuro da ripetere

```javascript
Idempotent: doing it twice has the same effect as doing it once

Why it matters: networks fail. The client does not know if the request arrived, so it retries.
Without protection a retry can charge a customer twice.

Naturally idempotent:  GET, PUT (replace), DELETE
Not idempotent:        POST /payments, "add 10 to balance"

Idempotency key: the client sends a unique ID per operation
POST /payments
Idempotency-Key: 7c9e6679-7425-40de-944b-e07fc1f90ae7

// Server
app.post('/payments', async (req, res) => {
  const key = req.get('Idempotency-Key');
  if (!key) return res.status(400).json({ error: 'Idempotency-Key required' });

  const saved = await db.idempotency.find(key);
  if (saved) return res.status(saved.status).json(saved.body);     // replay the first result

  const result = await charge(req.body);                           // do the work ONCE
  await db.idempotency.save(key, { status: 201, body: result });   // unique index on key
  res.status(201).json(result);
});

Same idea for queue consumers: remember processed message IDs, skip duplicates.
```

```figure
type: flow
caption: "Chiave di idempotenza."
items:
  - label: "Il client invia una chiave"
    note: "Unica per azione."
    icon: user
  - label: "Il server controlla"
    note: "Vista prima?"
    icon: database
  - label: "Prima volta: esegui"
    note: "Salva il risultato."
    icon: gear
  - label: "Ripetuta: restituisci il risultato"
    note: "Nessun secondo addebito."
    icon: check
```

```figure
type: compare
caption: "Quali metodi?"
columns:
  - title: "Idempotenti"
    items:
      - "GET, PUT, DELETE"
      - "Riprova liberamente"
      - "Stesso stato finale"
  - title: "Richiedono una chiave"
    items:
      - "POST crea o paga"
      - "Riprovare può duplicare"
      - "Usa Idempotency-Key"
```

## Errori comuni

- Ripetere pagamenti senza chiave, addebitando due volte.
- Salvare la chiave dopo il lavoro, così un crash nel mezzo rompe la garanzia.
- Chiavi senza indice univoco, così due richieste parallele passano entrambe.

## Provalo tu stesso

Aggiungi una chiave di idempotenza a un endpoint di creazione ordine e invia due volte la stessa richiesta.
