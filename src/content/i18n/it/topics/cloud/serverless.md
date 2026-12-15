---
title: "Funzioni serverless"
summary: 'Il serverless esegue il tuo codice come funzioni su richiesta. Il cloud gestisce server e scalabilità, e paghi solo quando il codice gira.'
---

## Funzioni, non server

```javascript
Serverless: you write functions, the cloud runs them on demand. No servers to manage.

Characteristics
- Runs only when triggered (HTTP request, file upload, queue message, schedule)
- Scales automatically from zero to thousands of copies
- Pay per execution and per millisecond; idle costs ~nothing
- Limits: max run time (e.g. 15 min), memory, cold start (first call is slower)

// AWS Lambda (Node.js): resize an image when it is uploaded
export const handler = async (event) => {
  for (const record of event.Records) {
    const key = decodeURIComponent(record.s3.object.key);
    const img = await s3.send(new GetObjectCommand({ Bucket: record.s3.bucket.name, Key: key }));
    const small = await resize(await img.Body.transformToByteArray(), 300);
    await s3.send(new PutObjectCommand({ Bucket: record.s3.bucket.name, Key: `thumbs/${key}`, Body: small }));
  }
  return { statusCode: 200 };
};

Other serverless pieces: API Gateway, object storage events, queues, DynamoDB/Firestore, Step Functions.
Good for: APIs with uneven traffic, background jobs, webhooks, scheduled tasks, glue code.
Poor for: long-running jobs, steady high load (can cost more), very low latency every time.

Tips: keep functions small and stateless, set a timeout, limit concurrency to protect your database,
keep packages small to reduce cold starts, handle retries (make it idempotent).
```

```figure
type: flow
caption: "Dall'evento al risultato."
items:
  - label: "Evento"
    note: "Richiesta, upload, pianificazione."
    icon: cloud
  - label: "Parte la funzione"
    note: "Su richiesta."
    icon: code
  - label: "Il lavoro viene fatto"
    note: "Entro i limiti di tempo."
    icon: gear
  - label: "Scala a zero"
    note: "Da inattiva non costa nulla."
    icon: check
```

```figure
type: compare
caption: "Adatto o no?"
columns:
  - title: "Adatto"
    items:
      - "Traffico irregolare"
      - "Lavori in background e a eventi"
      - "Piccole API e codice di collegamento"
  - title: "Poco adatto"
    items:
      - "Attività di lunga durata"
      - "Carico pesante e costante"
      - "Bassa latenza rigida sempre"
```

## Errori comuni

- Funzioni che scalano e sovraccaricano il database.
- Non gestire i nuovi tentativi, così il lavoro gira due volte.
- Pacchetti grandi che rallentano gli avvii a freddo.

## Provalo tu stesso

Distribuisci una funzione che restituisce "hello" via HTTP, chiamala e leggi la durata fatturata.
