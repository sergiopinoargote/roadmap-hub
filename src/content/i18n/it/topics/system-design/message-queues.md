---
title: "Code e flussi di eventi"
summary: 'Una coda di messaggi permette a una parte del sistema di passare lavoro a un''altra senza aspettare. Smorza i picchi, accelera le risposte e disaccoppia i servizi.'
---

## Fai il lavoro lento in background

```javascript
Message queue: send work now, process it later

Producer  ->  [ queue: msg msg msg ]  ->  Consumer(s)
(web app)       (RabbitMQ, SQS, Kafka)    (worker processes)

Why
- The user does not wait for slow work (emails, video, reports)
- Absorbs traffic spikes: the queue buffers, workers drain at their own speed
- Services are decoupled: the producer does not know who consumes
- Retries and dead-letter queue for messages that keep failing

// Producer: respond fast, queue the heavy work
app.post('/orders', async (req, res) => {
  const order = await db.orders.create(req.body);
  await queue.send('order.created', { orderId: order.id });
  res.status(202).json({ id: order.id, status: 'processing' });
});

// Consumer (worker)
queue.consume('order.created', async (msg) => {
  await sendConfirmationEmail(msg.orderId);
  await msg.ack();                       // only after success; otherwise it is redelivered
});

Delivery guarantees: at-most-once (may lose), at-least-once (may duplicate -> make
consumers idempotent), exactly-once (hard, costly).
Queue = one consumer per message.  Pub/sub topic = every subscriber gets a copy.
```

```figure
type: flow
caption: "Flusso della coda."
items:
  - label: "Producer"
    note: "Aggiunge un messaggio."
    icon: server
  - label: "Coda"
    note: "Lo conserva al sicuro."
    icon: box
  - label: "Worker"
    note: "Lo prende e lo elabora."
    icon: gear
  - label: "Conferma"
    note: "Il messaggio è completato."
    icon: check
```

```figure
type: layers
caption: "Cosa danno le code."
items:
  - label: "Risposte rapide"
    note: "L'utente non aspetta."
    icon: user
  - label: "Buffer"
    note: "Assorbe i picchi."
    icon: database
  - label: "Disaccoppiamento"
    note: "Servizi indipendenti."
    icon: box
  - label: "Nuovi tentativi"
    note: "Coda dei messaggi falliti."
    icon: warning
```

## Errori comuni

- Confermare un messaggio prima di finire il lavoro.
- Consumer non idempotenti, così un duplicato invia due email.
- Nessuna coda dei messaggi falliti, così un messaggio errato blocca tutto.

## Provalo tu stesso

Sposta l'invio email da un endpoint a un worker di coda e confronta il tempo di risposta.
