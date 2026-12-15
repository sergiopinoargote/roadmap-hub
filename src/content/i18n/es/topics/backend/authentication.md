---
title: "Autenticación"
summary: 'La autenticación responde una pregunta: ¿quién eres? El usuario prueba su identidad y el servidor la recuerda en las siguientes peticiones.'
---

## Demuestra quién eres

Un usuario envía sus credenciales una vez, como email y contraseña. El servidor las comprueba y devuelve algo para mostrar en las siguientes peticiones: un id de sesión o un token.

```js
import jwt from 'jsonwebtoken';

app.post('/login', async (req, res) => {
  const user = await findUserByEmail(req.body.email);
  const ok = user && (await verifyPassword(req.body.password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: 'Wrong email or password' });

  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '15m' });
  res.json({ token });
});

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).sub;
    next();
  } catch {
    res.status(401).json({ error: 'Please log in' });
  }
}
```

```figure
type: flow
caption: "Login y luego uso del token."
items:
  - label: "Login"
    note: "Email y contraseña."
    icon: user
  - label: "El servidor comprueba"
    note: "Compara con el hash guardado."
    icon: lock
  - label: "Se emite un token"
    note: "De vida corta."
    icon: file
  - label: "Siguientes peticiones"
    note: "Envían el token."
    icon: check
```

```figure
type: compare
caption: "¿Sesiones o tokens?"
columns:
  - title: "Sesión en el servidor"
    items:
      - "Estado guardado en el servidor"
      - "Fácil de revocar"
      - "Necesita almacenamiento compartido al escalar"
  - title: "Token firmado (JWT)"
    items:
      - "Estado dentro del token"
      - "No necesita consulta"
      - "Difícil de revocar, así que que dure poco"
```

## Errores comunes

- Decir si el email o la contraseña fallaron. Usa un solo mensaje.
- Tokens que nunca caducan.
- Guardar secretos en el token. Solo está firmado, no oculto.

## Pruébalo tú mismo

Añade un endpoint `/login` y un `/me` protegido a una API pequeña. Comprueba que `/me` devuelve 401 sin token.
