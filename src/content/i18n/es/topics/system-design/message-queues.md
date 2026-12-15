---
title: "Colas y flujos de eventos"
summary: 'Una cola de mensajes permite que una parte del sistema pase trabajo a otra sin esperar. Suaviza picos, acelera respuestas y desacopla servicios.'
---

## Haz el trabajo lento en segundo plano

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
caption: "Flujo de la cola."
items:
  - label: "Productor"
    note: "Añade un mensaje."
    icon: server
  - label: "Cola"
    note: "Lo guarda con seguridad."
    icon: box
  - label: "Worker"
    note: "Lo toma y lo procesa."
    icon: gear
  - label: "Confirmación"
    note: "El mensaje está hecho."
    icon: check
```

```figure
type: layers
caption: "Qué te dan las colas."
items:
  - label: "Respuestas rápidas"
    note: "El usuario no espera."
    icon: user
  - label: "Amortiguación"
    note: "Absorbe picos."
    icon: database
  - label: "Desacoplamiento"
    note: "Servicios independientes."
    icon: box
  - label: "Reintentos"
    note: "Cola de mensajes fallidos."
    icon: warning
```

## Errores comunes

- Confirmar un mensaje antes de terminar el trabajo.
- Consumidores no idempotentes, y un duplicado envía dos correos.
- Sin cola de mensajes fallidos, y un mensaje malo bloquea todo.

## Pruébalo tú mismo

Mueve el envío de correo de un endpoint a un worker de cola y compara el tiempo de respuesta.
