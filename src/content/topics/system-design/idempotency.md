---
title: 'Idempotency and retries'
summary: 'An idempotent operation gives the same result no matter how many times you repeat it. It makes retries safe, which is vital when networks fail.'
resources:
  - type: docs
    title: 'Idempotent requests (Stripe)'
    url: https://docs.stripe.com/api/idempotent_requests
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## Safe to retry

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
caption: "Idempotency key."
items:
  - label: "Client sends key"
    note: "Unique per action."
    icon: user
  - label: "Server checks"
    note: "Seen before?"
    icon: database
  - label: "First time: do it"
    note: "Save the result."
    icon: gear
  - label: "Repeat: replay result"
    note: "No second charge."
    icon: check
```

```figure
type: compare
caption: "Which methods?"
columns:
  - title: "Idempotent"
    items:
      - "GET, PUT, DELETE"
      - "Retry freely"
      - "Same final state"
  - title: "Needs a key"
    items:
      - "POST create or pay"
      - "Retry can duplicate"
      - "Use Idempotency-Key"
```

## Common mistakes

- Retrying payments with no key, which charges twice.
- Saving the key after the work, so a crash in between breaks the guarantee.
- Keys with no unique index, so two parallel requests both pass.

## Try it yourself

Add an idempotency key to a create-order endpoint and send the same request twice.
