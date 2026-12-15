---
title: "Circuit breaker"
summary: 'Un circuit breaker smette di chiamare un servizio che sta fallendo, così il sistema fallisce in fretta e il servizio può riprendersi, invece di accumulare richieste in attesa.'
---

## Fallisci in fretta, recupera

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
caption: "Tre stati."
items:
  - label: "Chiuso"
    note: "Le chiamate passano, si contano gli errori."
    icon: check
  - label: "Aperto"
    note: "Fallisce subito con un piano B."
    icon: warning
  - label: "Semiaperto"
    note: "Poche chiamate di prova."
    icon: gear
  - label: "Torna chiuso"
    note: "Se le prove riescono."
    icon: check
```

```figure
type: layers
caption: "Cassetta degli attrezzi della resilienza."
items:
  - label: "Timeout"
    note: "Non aspettare per sempre."
    icon: gear
  - label: "Nuovi tentativi con backoff"
    note: "Solo per chiamate sicure."
    icon: cloud
  - label: "Fallback"
    note: "Una risposta più economica."
    icon: box
  - label: "Bulkhead"
    note: "Isolano le risorse."
    icon: lock
```

## Errori comuni

- Nessun timeout, così i thread aspettano finché il sistema si esaurisce.
- Riprovare subito e in sincronia, martellando un servizio in difficoltà.
- Nessun fallback, così l'utente vede comunque un errore.

## Provalo tu stesso

Avvolgi una chiamata a un servizio finto e lento nel breaker e guardalo aprirsi dopo cinque errori.
