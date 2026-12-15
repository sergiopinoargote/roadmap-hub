---
title: "Sesiones y tokens"
summary: 'Tras iniciar sesión, la app necesita recordarte. Una sesión guarda el estado en el servidor; un token lo lleva contigo. Ambos deben protegerse.'
---

## Recuerda al usuario de forma segura

```javascript
// Session cookie (server remembers you)
res.cookie('sid', sessionId, {
  httpOnly: true,     // JavaScript cannot read it (blocks theft via XSS)
  secure: true,       // only over HTTPS
  sameSite: 'lax',    // not sent on most cross-site requests (helps against CSRF)
  maxAge: 1000 * 60 * 60 * 8
});

// JWT (token carries the claims, signed by the server)
const token = jwt.sign({ sub: user.id, role: 'user' }, SECRET, { expiresIn: '15m' });

// Verify on every request
const claims = jwt.verify(token, SECRET, { algorithms: ['HS256'] });   // fix the algorithm

// Rules: short expiry, refresh tokens that can be revoked,
// never put secrets in a JWT (it is only encoded, not encrypted)
```

```figure
type: compare
caption: "¿Sesión o JWT?"
columns:
  - title: "Sesión en el servidor (cookie)"
    items:
      - "Estado en el servidor"
      - "Fácil de revocar"
      - "Necesita almacenamiento compartido al escalar"
  - title: "Token JWT"
    items:
      - "Estado dentro del token"
      - "Escala sin consulta"
      - "Difícil de revocar, así que que dure poco"
```

```figure
type: layers
caption: "Opciones de la cookie."
items:
  - label: "HttpOnly"
    note: "Oculta al código de la página."
    icon: lock
  - label: "Secure"
    note: "Solo HTTPS."
    icon: globe
  - label: "SameSite"
    note: "Limita el envío entre sitios."
    icon: check
  - label: "Expiración"
    note: "No para siempre."
    icon: warning
```

## Errores comunes

- Guardar tokens en `localStorage`, donde cualquier fallo XSS puede leerlos.
- Tokens que nunca expiran o sin forma de cerrar sesión.
- Aceptar un JWT con algoritmo "none" o confiar en su contenido sin verificar la firma.

## Pruébalo tú mismo

Inicia sesión en tu app, abre las herramientas del navegador y revisa las opciones de tu cookie de sesión.
