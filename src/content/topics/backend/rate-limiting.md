---
title: 'Rate limiting'
summary: 'Rate limiting caps how many requests one client can make in a period. It protects your API from abuse and accidents.'
resources:
  - type: docs
    title: 'HTTP 429 (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429
  - type: docs
    title: 'Rate-limiting strategies'
    url: https://cloud.google.com/architecture/rate-limiting-strategies-techniques
---

## Slow down, please

One buggy script or one attacker can send thousands of requests. A rate limiter counts requests per client and answers **429 Too Many Requests** after the limit.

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
caption: "How a limiter decides."
items:
  - label: "Request arrives"
    note: "Identify the client."
    icon: browser
  - label: "Count in window"
    note: "Compare with the limit."
    icon: gear
  - label: "Under limit"
    note: "Process it."
    icon: check
  - label: "Over limit"
    note: "429 and Retry-After."
    icon: warning
```

```figure
type: compare
caption: "Fixed window or token bucket?"
columns:
  - title: "Fixed window"
    items:
      - "Count per minute"
      - "Simple"
      - "Bursts at window edges"
  - title: "Token bucket"
    items:
      - "Tokens refill steadily"
      - "Allows short bursts"
      - "Smoother control"
```

## Common mistakes

- One global limit. Use stricter limits for login and expensive endpoints.
- Identifying clients only by IP, which can hit many users behind one network.
- Keeping counters in memory with several servers. Use a shared store such as Redis.

## Try it yourself

Add a limit of 5 requests per minute to an endpoint and call it 7 times. Read the status code and the Retry-After header.
