---
title: 'Queues and messaging'
summary: 'Cloud messaging services (queues, topics, streams and event buses) let services talk without waiting for each other, absorbing spikes and isolating failures.'
resources:
  - type: docs
    title: 'Amazon SQS'
    url: https://aws.amazon.com/sqs/
  - type: docs
    title: 'RabbitMQ tutorials'
    url: https://www.rabbitmq.com/tutorials
---

## Send it, do not wait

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
caption: "Messaging types."
items:
  - label: "Queue"
    note: "One consumer per message."
    icon: box
  - label: "Topic"
    note: "Every subscriber gets a copy."
    icon: cloud
  - label: "Stream"
    note: "Ordered log, replay."
    icon: database
  - label: "Event bus"
    note: "Rules route events."
    icon: gear
```

```figure
type: flow
caption: "Fan-out."
items:
  - label: "Order placed"
    note: "Event published."
    icon: server
  - label: "Topic"
    note: "Copies to subscribers."
    icon: cloud
  - label: "Email, stock, analytics"
    note: "Each has a queue."
    icon: box
  - label: "Independent work"
    note: "One failing does not block others."
    icon: check
```

## Common mistakes

- Handlers that are not idempotent, in a system with at-least-once delivery.
- No dead-letter queue, so a poison message loops forever.
- Visibility timeout shorter than the work, causing duplicates.

## Try it yourself

Create a queue and a dead-letter queue, send ten messages and process them with a small script.
