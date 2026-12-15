---
title: "Colas y mensajería"
summary: 'Los servicios de mensajería en la nube (colas, temas, streams y buses de eventos) permiten que los servicios hablen sin esperarse, absorbiendo picos y aislando fallos.'
---

## Envíalo, no esperes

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
caption: "Tipos de mensajería."
items:
  - label: "Cola"
    note: "Un consumidor por mensaje."
    icon: box
  - label: "Tema"
    note: "Cada suscriptor recibe una copia."
    icon: cloud
  - label: "Stream"
    note: "Registro ordenado, repetible."
    icon: database
  - label: "Bus de eventos"
    note: "Reglas enrutan eventos."
    icon: gear
```

```figure
type: flow
caption: "Difusión (fan-out)."
items:
  - label: "Pedido realizado"
    note: "Evento publicado."
    icon: server
  - label: "Tema"
    note: "Copias a los suscriptores."
    icon: cloud
  - label: "Correo, stock, analítica"
    note: "Cada uno tiene su cola."
    icon: box
  - label: "Trabajo independiente"
    note: "Si uno falla, no bloquea a los demás."
    icon: check
```

## Errores comunes

- Manejadores no idempotentes en un sistema con entrega al menos una vez.
- Sin cola de mensajes fallidos, y un mensaje venenoso se repite sin fin.
- Visibility timeout más corto que el trabajo, lo que causa duplicados.

## Pruébalo tú mismo

Crea una cola y una cola de mensajes fallidos, envía diez mensajes y procésalos con un script pequeño.
