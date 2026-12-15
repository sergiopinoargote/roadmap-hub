---
title: "Circuit breakers"
summary: 'Un circuit breaker deja de llamar a un servicio que falla, para que tu sistema falle rápido y el servicio se recupere, en vez de acumular peticiones en espera.'
---

## Falla rápido, recupérate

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
caption: "Tres estados."
items:
  - label: "Cerrado"
    note: "Pasan las llamadas, se cuentan fallos."
    icon: check
  - label: "Abierto"
    note: "Falla rápido con un plan B."
    icon: warning
  - label: "Semiabierto"
    note: "Unas pocas llamadas de prueba."
    icon: gear
  - label: "Vuelve a cerrado"
    note: "Si las pruebas funcionan."
    icon: check
```

```figure
type: layers
caption: "Caja de herramientas de resiliencia."
items:
  - label: "Timeouts"
    note: "Nunca esperes para siempre."
    icon: gear
  - label: "Reintentos con backoff"
    note: "Solo para llamadas seguras."
    icon: cloud
  - label: "Plan B (fallback)"
    note: "Una respuesta más barata."
    icon: box
  - label: "Bulkheads"
    note: "Aíslan recursos."
    icon: lock
```

## Errores comunes

- Sin timeout, y los hilos esperan hasta agotar el sistema.
- Reintentar de inmediato y a la vez, lo que castiga a un servicio con problemas.
- Sin plan B, y el usuario sigue viendo un error.

## Pruébalo tú mismo

Envuelve una llamada a un servicio falso y lento en el breaker y mira cómo se abre tras cinco fallos.
