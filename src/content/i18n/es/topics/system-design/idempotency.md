---
title: "Idempotencia y reintentos"
summary: 'Una operación idempotente da el mismo resultado sin importar cuántas veces la repitas. Hace seguros los reintentos, vital cuando fallan las redes.'
---

## Seguro de reintentar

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
caption: "Clave de idempotencia."
items:
  - label: "El cliente envía una clave"
    note: "Única por acción."
    icon: user
  - label: "El servidor comprueba"
    note: "¿Ya la vio?"
    icon: database
  - label: "Primera vez: ejecuta"
    note: "Guarda el resultado."
    icon: gear
  - label: "Repetida: devuelve el resultado"
    note: "Sin segundo cobro."
    icon: check
```

```figure
type: compare
caption: "¿Qué métodos?"
columns:
  - title: "Idempotentes"
    items:
      - "GET, PUT, DELETE"
      - "Reintenta sin problema"
      - "Mismo estado final"
  - title: "Necesitan clave"
    items:
      - "POST crear o pagar"
      - "Reintentar puede duplicar"
      - "Usa Idempotency-Key"
```

## Errores comunes

- Reintentar pagos sin clave, lo que cobra dos veces.
- Guardar la clave después del trabajo, y un fallo intermedio rompe la garantía.
- Claves sin índice único, y dos peticiones paralelas pasan las dos.

## Pruébalo tú mismo

Añade una clave de idempotencia a un endpoint de crear pedido y envía dos veces la misma petición.
