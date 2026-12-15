---
title: 'Serverless functions'
summary: 'Serverless runs your code as functions on demand. The cloud handles servers and scaling, and you pay only when code runs.'
resources:
  - type: docs
    title: 'AWS Lambda'
    url: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
  - type: docs
    title: 'Azure Functions'
    url: https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview
---

## Functions, not servers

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
caption: "Event to result."
items:
  - label: "Event"
    note: "Request, upload, schedule."
    icon: cloud
  - label: "Function starts"
    note: "On demand."
    icon: code
  - label: "Work is done"
    note: "Within time limits."
    icon: gear
  - label: "Scales to zero"
    note: "Idle costs nothing."
    icon: check
```

```figure
type: compare
caption: "Good fit or not?"
columns:
  - title: "Good fit"
    items:
      - "Uneven traffic"
      - "Background and event jobs"
      - "Small APIs and glue code"
  - title: "Poor fit"
    items:
      - "Long-running tasks"
      - "Steady heavy load"
      - "Strict low latency every time"
```

## Common mistakes

- Functions that scale up and overwhelm the database.
- Not handling retries, so work runs twice.
- Large packages that make cold starts slow.

## Try it yourself

Deploy a function that returns "hello" over HTTP, then call it and read the billed duration.
