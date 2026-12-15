---
title: "Registro y detección"
summary: 'No puedes detener lo que no ves. Buenos logs y alertas muestran los ataques a tiempo y ayudan a entender qué pasó después.'
---

## Velo y luego reacciona

```javascript
// Structured logs: easy to search and alert on
logger.info({
  event: 'login_failed',
  userId: 'u_123',
  ip: req.ip,
  reason: 'bad_password',
  requestId: req.id
});

// Log: logins (success and failure), permission denials, password changes,
//      admin actions, data exports, validation errors
// Do NOT log: passwords, tokens, full card numbers, personal data you do not need

// Detection idea (pseudo-query)
// more than 10 login_failed from one ip in 5 minutes  -> alert
// login success from a new country right after a failure -> alert
// admin_action outside business hours                   -> alert
```

```figure
type: flow
caption: "Del evento a la acción."
items:
  - label: "Registra eventos de seguridad"
    note: "Estructurados y con hora."
    icon: file
  - label: "Recoge en un punto central"
    note: "Lejos del servidor."
    icon: cloud
  - label: "Detecta patrones"
    note: "Reglas y alertas."
    icon: warning
  - label: "Responde"
    note: "Investiga y bloquea."
    icon: gear
```

```figure
type: compare
caption: "¿Qué registrar y qué no?"
columns:
  - title: "Registrar"
    items:
      - "Inicios de sesión y fallos"
      - "Denegaciones de permiso"
      - "Acciones de administración"
  - title: "Nunca registrar"
    items:
      - "Contraseñas y tokens"
      - "Números de tarjeta completos"
      - "Datos personales innecesarios"
```

Envía los logs a un lugar aparte. Un atacante que entre al servidor intentará borrar los logs locales.

## Errores comunes

- Registrar todo, de modo que nadie encuentra las líneas útiles.
- Alertas que nadie lee, hasta que nadie confía en ellas.
- Logs sin id de petición ni zona horaria, lo que hace imposible una línea de tiempo.

## Pruébalo tú mismo

Añade un log estructurado para inicios de sesión fallidos y escribe la regla de alerta que querrías que te despertara.
