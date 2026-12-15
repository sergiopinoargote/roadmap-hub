---
title: "Sesiones y cookies"
summary: 'Una cookie es un pequeño dato que el navegador guarda y devuelve automáticamente. Una sesión usa una cookie para reconocer a un usuario que inició sesión.'
---

## Una credencial que lleva el navegador

Tras el login, el servidor crea una **sesión** (datos guardados en el servidor) y envía al navegador una cookie solo con el id de la sesión. El navegador envía esa cookie en cada petición, así el servidor sabe quién es.

```js
import session from 'express-session';

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,      // JavaScript cannot read it
    secure: true,        // only over HTTPS
    sameSite: 'lax',     // helps against CSRF
    maxAge: 1000 * 60 * 60 * 8,
  },
}));

app.post('/login', async (req, res) => {
  // ...check password...
  req.session.userId = user.id;
  res.json({ ok: true });
});
```

```figure
type: flow
caption: "Cómo funciona una sesión."
items:
  - label: "Login"
    note: "El servidor crea una sesión."
    icon: server
  - label: "Set-Cookie"
    note: "El navegador guarda el id."
    icon: browser
  - label: "Cada petición"
    note: "Se devuelve la cookie."
    icon: globe
  - label: "Consulta"
    note: "El servidor encuentra al usuario."
    icon: check
```

```figure
type: layers
caption: "Ajustes de cookie importantes."
items:
  - label: "HttpOnly"
    note: "Los scripts no pueden leerla."
    icon: lock
  - label: "Secure"
    note: "Solo HTTPS."
    icon: lock
  - label: "SameSite"
    note: "Limita el envío entre sitios."
    icon: gear
  - label: "Max-Age"
    note: "Cuándo caduca."
    icon: file
```

## Errores comunes

- Cookies sin `HttpOnly` ni `Secure`.
- Guardar todo el usuario en la cookie en vez de un id.
- Sin caducidad y sin logout que destruya la sesión.

## Pruébalo tú mismo

En DevTools, abre Application y luego Cookies. Inicia sesión en un sitio que hagas y revisa cada bandera de la cookie de sesión.
