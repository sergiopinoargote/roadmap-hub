---
title: 'Queues and event streams'
summary: 'A message queue lets one part of a system hand work to another without waiting. It smooths spikes, speeds up responses and decouples services.'
resources:
  - type: docs
    title: 'Apache Kafka'
    url: https://kafka.apache.org/documentation/
  - type: docs
    title: 'RabbitMQ tutorials'
    url: https://www.rabbitmq.com/tutorials
---

## Do slow work in the background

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
caption: "Queue flow."
items:
  - label: "Producer"
    note: "Adds a message."
    icon: server
  - label: "Queue"
    note: "Holds it safely."
    icon: box
  - label: "Worker"
    note: "Takes and processes."
    icon: gear
  - label: "Acknowledge"
    note: "Message is done."
    icon: check
```

```figure
type: layers
caption: "What queues give you."
items:
  - label: "Fast replies"
    note: "User does not wait."
    icon: user
  - label: "Buffering"
    note: "Absorbs spikes."
    icon: database
  - label: "Decoupling"
    note: "Services stay independent."
    icon: box
  - label: "Retries"
    note: "Dead-letter queue."
    icon: warning
```

## Common mistakes

- Acknowledging a message before the work finishes.
- Consumers that are not idempotent, so a duplicate sends two emails.
- No dead-letter queue, so one bad message blocks everything.

## Try it yourself

Move email sending from an endpoint into a queue worker and compare the response time.
