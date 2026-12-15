---
title: "Registros y monitorización"
summary: 'La observabilidad te permite entender qué hace tu sistema en ejecución, usando logs, métricas y trazas.'
---

## Mira dentro de un sistema en marcha

Cuando algo falla a las 3 de la madrugada, necesitas pruebas. Los buenos sistemas emiten tres tipos de señales.

```figure
type: layers
caption: "Los tres pilares."
items:
  - label: "Logs"
    note: "Qué ocurrió, evento a evento."
    icon: file
  - label: "Métricas"
    note: "Números en el tiempo: errores, latencia."
    icon: gear
  - label: "Trazas"
    note: "El camino de una petición entre servicios."
    icon: globe
```

```js
// Structured logs: one JSON object per line, easy to search
logger.info({ event: 'order.created', orderId: 'o-1001', userId: 7, ms: 42 });
logger.error({ event: 'payment.failed', orderId: 'o-1001', err: error.message });

// A metric: a number over time
httpRequestDuration.observe({ route: '/orders', status: 201 }, 0.042);

// A trace id passed along every service
// x-request-id: 8f1c2d... appears in all logs of one request
```

```figure
type: flow
caption: "De la alerta a la causa."
items:
  - label: "Alerta"
    note: "La tasa de errores es alta."
    icon: warning
  - label: "Métricas"
    note: "Qué ruta, desde cuándo."
    icon: gear
  - label: "Traza"
    note: "Qué servicio es lento."
    icon: globe
  - label: "Logs"
    note: "El error exacto."
    icon: check
```

## Errores comunes

- Logs en texto plano difíciles de buscar. Usa JSON estructurado.
- Registrar secretos, contraseñas o datos personales.
- Alertas por todo, y la gente las ignora. Alerta sobre lo que daña a los usuarios.

## Pruébalo tú mismo

Añade un id de petición a cada línea de log de una API pequeña, provoca un error y encuentra todas las líneas de esa petición.
