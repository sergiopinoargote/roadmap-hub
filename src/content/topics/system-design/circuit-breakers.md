---
title: 'Circuit breakers'
summary: 'A circuit breaker stops calls to a failing service so your system fails fast and the service can recover, instead of piling up waiting requests.'
resources:
  - type: docs
    title: 'Circuit breaker pattern'
    url: https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
  - type: docs
    title: "Amazon Builders' Library"
    url: https://aws.amazon.com/builders-library/
---

## Fail fast, recover

```typescript
Circuit breaker: stop calling a service that is failing

States
CLOSED     normal: calls go through, failures are counted
OPEN       too many failures: calls fail IMMEDIATELY (no waiting), service gets time to recover
HALF-OPEN  after a pause, let a few test calls through. Success -> CLOSED. Failure -> OPEN.

class CircuitBreaker {
  state = 'CLOSED'; failures = 0; openedAt = 0;
  constructor(private maxFailures = 5, private resetMs = 10_000) {}

  async call<T>(fn: () => Promise<T>, fallback: () => T): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.openedAt < this.resetMs) return fallback();   // fail fast
      this.state = 'HALF_OPEN';
    }
    try {
      const result = await withTimeout(fn(), 2000);                      // always a timeout
      this.state = 'CLOSED'; this.failures = 0;
      return result;
    } catch {
      this.failures++;
      if (this.state === 'HALF_OPEN' || this.failures >= this.maxFailures) {
        this.state = 'OPEN'; this.openedAt = Date.now();
      }
      return fallback();
    }
  }
}
const recs = await breaker.call(() => api.recommendations(userId), () => []);  // fallback: empty list

Also: timeouts, retries with backoff + jitter, bulkheads (separate pools), fallbacks.
Libraries: resilience4j (Java), Polly (.NET), opossum (Node).
```

```figure
type: flow
caption: "Three states."
items:
  - label: "Closed"
    note: "Calls pass, failures counted."
    icon: check
  - label: "Open"
    note: "Fail fast with a fallback."
    icon: warning
  - label: "Half-open"
    note: "A few test calls."
    icon: gear
  - label: "Back to closed"
    note: "If the tests succeed."
    icon: check
```

```figure
type: layers
caption: "Resilience toolbox."
items:
  - label: "Timeouts"
    note: "Never wait forever."
    icon: gear
  - label: "Retries with backoff"
    note: "Only for safe calls."
    icon: cloud
  - label: "Fallbacks"
    note: "A cheaper answer."
    icon: box
  - label: "Bulkheads"
    note: "Isolate resources."
    icon: lock
```

## Common mistakes

- No timeout, so threads wait until the system runs out.
- Retrying immediately and in sync, which hammers a struggling service.
- No fallback, so the user still sees an error.

## Try it yourself

Wrap a call to a slow fake service in the breaker and watch it open after five failures.
