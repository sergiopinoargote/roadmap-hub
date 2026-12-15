---
title: "Límite de peticiones"
summary: 'El límite de peticiones restringe cuántas puede hacer un cliente en un periodo. Protege tu API de abusos y accidentes.'
---

## Más despacio, por favor

Un script con errores o un atacante puede enviar miles de peticiones. Un limitador cuenta peticiones por cliente y responde **429 Too Many Requests** al pasar el límite.

```js
import rateLimit from 'express-rate-limit';

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,      // 1 minute
  limit: 100,               // 100 requests per client per window
  standardHeaders: true,    // sends RateLimit-* headers
});

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });

app.use('/api', apiLimiter);
app.use('/login', loginLimiter);

// When the limit is hit:
// HTTP 429 Too Many Requests
// Retry-After: 30
```

```figure
type: flow
caption: "Cómo decide un limitador."
items:
  - label: "Llega una petición"
    note: "Identifica al cliente."
    icon: browser
  - label: "Cuenta en la ventana"
    note: "Compara con el límite."
    icon: gear
  - label: "Bajo el límite"
    note: "Se procesa."
    icon: check
  - label: "Sobre el límite"
    note: "429 y Retry-After."
    icon: warning
```

```figure
type: compare
caption: "¿Ventana fija o token bucket?"
columns:
  - title: "Ventana fija"
    items:
      - "Cuenta por minuto"
      - "Simple"
      - "Ráfagas en los bordes de la ventana"
  - title: "Token bucket"
    items:
      - "Los tokens se recargan de forma continua"
      - "Permite ráfagas cortas"
      - "Control más suave"
```

## Errores comunes

- Un único límite global. Usa límites más estrictos para login y endpoints costosos.
- Identificar clientes solo por IP, lo que puede afectar a muchos usuarios tras una misma red.
- Guardar contadores en memoria con varios servidores. Usa un almacén compartido como Redis.

## Pruébalo tú mismo

Añade un límite de 5 peticiones por minuto a un endpoint y llámalo 7 veces. Lee el código de estado y la cabecera Retry-After.
