---
title: "Autenticación"
summary: 'La autenticación demuestra quién es un usuario. Usa herramientas probadas, aplica hash a las contraseñas, limita los intentos y añade un segundo factor cuando puedas.'
---

## Demuestra quién eres

```javascript
// Authentication = "Who are you?"   Authorization = "What may you do?"

// Login endpoint (Node.js, simplified)
app.post('/login', rateLimit, async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);

  // Same answer and similar time whether the email exists or not
  const ok = user && await argon2.verify(user.passwordHash, password);
  if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

  if (user.mfaEnabled) return res.json({ next: 'mfa' });   // second factor
  startSession(res, user.id);
  res.json({ ok: true });
});
```

```figure
type: layers
caption: "Factores de prueba."
items:
  - label: "Algo que sabes"
    note: "Contraseña, PIN."
    icon: lock
  - label: "Algo que tienes"
    note: "Teléfono, llave de seguridad."
    icon: phone
  - label: "Algo que eres"
    note: "Huella, rostro."
    icon: user
```

```figure
type: compare
caption: "¿Construirlo o usar un servicio?"
columns:
  - title: "Construirlo tú"
    items:
      - "Control total"
      - "Fácil equivocarse"
      - "Cargas con todo el riesgo"
  - title: "Usar un proveedor probado"
    items:
      - "Flujos probados (OAuth, passkeys, MFA)"
      - "Menos código que proteger"
      - "Dependencia de un proveedor"
```

Aún mejor: las **passkeys** (WebAuthn) reemplazan las contraseñas con llaves que no se pueden suplantar con phishing.

## Errores comunes

- Decir por separado "email no encontrado" o "contraseña incorrecta". Usa un solo mensaje.
- Sin límite de intentos de inicio de sesión.
- Inventar tu propia criptografía o esquema de login.

## Pruébalo tú mismo

Añade limitación de peticiones y un mensaje de error genérico a una ruta de login y prueba 20 contraseñas malas.
