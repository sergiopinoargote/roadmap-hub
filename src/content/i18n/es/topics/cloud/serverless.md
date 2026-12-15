---
title: "Funciones serverless"
summary: 'Serverless ejecuta tu código como funciones bajo demanda. La nube se encarga de servidores y escalado, y pagas solo cuando el código se ejecuta.'
---

## Funciones, no servidores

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
caption: "Del evento al resultado."
items:
  - label: "Evento"
    note: "Petición, subida, programación."
    icon: cloud
  - label: "Arranca la función"
    note: "Bajo demanda."
    icon: code
  - label: "Se hace el trabajo"
    note: "Dentro de los límites de tiempo."
    icon: gear
  - label: "Escala a cero"
    note: "Inactiva no cuesta nada."
    icon: check
```

```figure
type: compare
caption: "¿Encaja o no?"
columns:
  - title: "Encaja bien"
    items:
      - "Tráfico irregular"
      - "Tareas en segundo plano y por eventos"
      - "APIs pequeñas y código de unión"
  - title: "Encaja mal"
    items:
      - "Tareas de larga duración"
      - "Carga pesada y constante"
      - "Baja latencia estricta siempre"
```

## Errores comunes

- Funciones que escalan y saturan la base de datos.
- No manejar reintentos, y el trabajo se ejecuta dos veces.
- Paquetes grandes que vuelven lentos los arranques en frío.

## Pruébalo tú mismo

Despliega una función que devuelva "hello" por HTTP, llámala y lee la duración facturada.
