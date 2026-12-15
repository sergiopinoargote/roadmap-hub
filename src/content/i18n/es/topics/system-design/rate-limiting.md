---
title: "Límite de peticiones"
summary: 'El rate limiting restringe cuántas peticiones puede hacer un cliente en un periodo. Protege tu sistema del abuso y la sobrecarga.'
---

## Protege el sistema

```javascript
Rate limiting: cap how many requests a client can make in a time window

Why: stop abuse and bots, protect the database, share capacity fairly, control cost.

Algorithms
- Fixed window:    100 requests per minute, counter resets (burst at the window edge)
- Sliding window:  smoother, counts the last 60 s exactly
- Token bucket:    tokens refill at a steady rate, a burst can spend saved tokens
- Leaky bucket:    requests leave at a constant rate

// Fixed window with Redis (Node)
async function limit(key, max = 100, windowSec = 60) {
  const n = await redis.incr(`rl:${key}`);
  if (n === 1) await redis.expire(`rl:${key}`, windowSec);
  return n <= max;
}
app.use(async (req, res, next) => {
  const ok = await limit(req.user?.id ?? req.ip);
  if (ok) return next();
  res.set('Retry-After', '60').status(429).json({ error: 'Too many requests' });
});

Good practice: limit per user/API key, stricter on login and expensive routes,
return 429 + Retry-After + remaining-quota headers, keep counters in shared Redis
(not per-server memory), and apply it at the gateway when you can.
```

```figure
type: flow
caption: "Una petición limitada."
items:
  - label: "Petición"
    note: "De un usuario o IP."
    icon: user
  - label: "Contador"
    note: "En Redis compartido."
    icon: database
  - label: "Bajo el límite"
    note: "Continúa."
    icon: check
  - label: "Sobre el límite"
    note: "429 y Retry-After."
    icon: warning
```

```figure
type: layers
caption: "Algoritmos."
items:
  - label: "Ventana fija"
    note: "Contador simple."
    icon: box
  - label: "Ventana deslizante"
    note: "Más suave."
    icon: gear
  - label: "Token bucket"
    note: "Permite pequeñas ráfagas."
    icon: database
  - label: "Leaky bucket"
    note: "Salida constante."
    icon: cloud
```

## Errores comunes

- Guardar contadores en la memoria de cada servidor, y los límites se multiplican.
- Un límite global para todas las rutas, incluido el login.
- Rechazar sin pista; envía 429 y Retry-After.

## Pruébalo tú mismo

Añade un límite de 5 intentos de login por minuto por IP y pruébalo con un bucle.
