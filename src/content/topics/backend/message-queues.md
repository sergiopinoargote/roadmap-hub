---
title: 'Message queues'
summary: 'A message queue holds jobs so another process can do them later. Your API answers fast while slow work happens in the background.'
resources:
  - type: docs
    title: 'RabbitMQ tutorials'
    url: https://www.rabbitmq.com/tutorials
  - type: docs
    title: 'Apache Kafka'
    url: https://kafka.apache.org/documentation/
---

## Do slow work later

Sending an email or resizing an image takes time. Instead of making the user wait, **add a job to a queue** and answer right away. A **worker** takes jobs from the queue and does them.

```js
// Producer: the web request only adds a job, then answers fast
await queue.add('send-welcome-email', { userId: 7 });
res.status(202).json({ status: 'queued' });

// Worker: a separate process takes jobs one by one
queue.process('send-welcome-email', async (job) => {
  const user = await getUser(job.data.userId);
  await sendEmail(user.email, 'Welcome!');
});   // if it fails, the queue can retry it
```

```figure
type: flow
caption: "Producer, queue, worker."
items:
  - label: "API (producer)"
    note: "Adds a job."
    icon: server
  - label: "Queue"
    note: "Holds jobs safely."
    icon: box
  - label: "Worker (consumer)"
    note: "Does the job."
    icon: gear
  - label: "Result"
    note: "Email sent."
    icon: check
```

```figure
type: compare
caption: "Direct call or queue?"
columns:
  - title: "Direct call"
    items:
      - "User waits"
      - "If it fails, the request fails"
      - "Simple"
  - title: "Queue"
    items:
      - "Fast answer"
      - "Retries on failure"
      - "Handles traffic spikes"
```

## Common mistakes

- Jobs that are not safe to repeat. Make them idempotent.
- No limit on retries, so one bad job loops forever.
- Not watching the queue size.

## Try it yourself

Describe which parts of "user signs up" should be done right away and which can go into a queue.
