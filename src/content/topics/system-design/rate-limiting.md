---
title: 'Rate limiting'
summary: 'Rate limiting restricts how many requests a client can make in a period. It protects your system from abuse and overload.'
resources:
  - type: docs
    title: 'Rate limiting pattern'
    url: https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern
  - type: docs
    title: 'HTTP 429 (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
---

## Protect the system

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
caption: "A limited request."
items:
  - label: "Request"
    note: "From a user or IP."
    icon: user
  - label: "Counter"
    note: "In shared Redis."
    icon: database
  - label: "Under limit"
    note: "Continue."
    icon: check
  - label: "Over limit"
    note: "429 and Retry-After."
    icon: warning
```

```figure
type: layers
caption: "Algorithms."
items:
  - label: "Fixed window"
    note: "Simple counter."
    icon: box
  - label: "Sliding window"
    note: "Smoother."
    icon: gear
  - label: "Token bucket"
    note: "Allows small bursts."
    icon: database
  - label: "Leaky bucket"
    note: "Constant outflow."
    icon: cloud
```

## Common mistakes

- Keeping counters in each server's memory, so limits multiply.
- One global limit for all routes, including login.
- Rejecting with no hint; send 429 and Retry-After.

## Try it yourself

Add a limit of 5 login attempts per minute per IP and test it with a loop.
