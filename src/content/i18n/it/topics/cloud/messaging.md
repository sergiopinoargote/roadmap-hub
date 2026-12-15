---
title: "Code e messaggistica"
summary: 'I servizi di messaggistica cloud (code, topic, stream e event bus) permettono ai servizi di parlare senza aspettarsi, assorbendo picchi e isolando i guasti.'
---

## Invialo, non aspettare

```javascript
Cloud messaging services decouple parts of a system

Queue (SQS, Azure Queue, Cloud Tasks)   one consumer processes each message
Topic / pub-sub (SNS, Pub/Sub, Service Bus)   every subscriber gets a copy
Streaming (Kinesis, Kafka, Event Hubs)  ordered log, replay, high throughput
Event bus (EventBridge, Event Grid)      route events by rules between services

Order placed -> [Topic: order.created] -> queue: email-service   -> sends receipt
                                       -> queue: stock-service   -> reserves items
                                       -> queue: analytics       -> stores event

# Send and receive (AWS SQS, Node)
await sqs.send(new SendMessageCommand({
  QueueUrl, MessageBody: JSON.stringify({ orderId: 42 }),
}));
const { Messages } = await sqs.send(new ReceiveMessageCommand({ QueueUrl, WaitTimeSeconds: 20 }));
for (const m of Messages ?? []) {
  await handle(JSON.parse(m.Body));
  await sqs.send(new DeleteMessageCommand({ QueueUrl, ReceiptHandle: m.ReceiptHandle }));
}

Rules: at-least-once delivery, so make handlers idempotent; set a visibility timeout longer
than processing time; use a dead-letter queue after N failures; monitor queue age and depth;
FIFO queues if order matters (lower throughput).
```

```figure
type: layers
caption: "Tipi di messaggistica."
items:
  - label: "Coda"
    note: "Un consumer per messaggio."
    icon: box
  - label: "Topic"
    note: "Ogni iscritto riceve una copia."
    icon: cloud
  - label: "Stream"
    note: "Log ordinato, rieseguibile."
    icon: database
  - label: "Event bus"
    note: "Regole instradano gli eventi."
    icon: gear
```

```figure
type: flow
caption: "Fan-out."
items:
  - label: "Ordine effettuato"
    note: "Evento pubblicato."
    icon: server
  - label: "Topic"
    note: "Copie agli iscritti."
    icon: cloud
  - label: "Email, scorte, analytics"
    note: "Ognuno ha una coda."
    icon: box
  - label: "Lavoro indipendente"
    note: "Se uno fallisce non blocca gli altri."
    icon: check
```

## Errori comuni

- Handler non idempotenti in un sistema con consegna almeno una volta.
- Nessuna coda dei messaggi falliti, così un messaggio velenoso gira all'infinito.
- Visibility timeout più corto del lavoro, causando duplicati.

## Provalo tu stesso

Crea una coda e una coda dei messaggi falliti, invia dieci messaggi ed elaborali con un piccolo script.
