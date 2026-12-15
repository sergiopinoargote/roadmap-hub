---
title: "Control de acceso roto"
summary: 'El control de acceso decide qué puede hacer cada usuario. Debe comprobarse en el servidor en cada petición, nunca solo en la interfaz.'
---

## Haber iniciado sesión no es estar autorizado

```javascript
// BROKEN: only checks that the user is logged in
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  res.json(invoice);                       // any user can read any invoice (IDOR)
});

// FIXED: check ownership on the server, every time
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  if (!invoice || invoice.ownerId !== req.user.id) {
    return res.status(404).end();          // do not reveal that it exists
  }
  res.json(invoice);
});

// Role check for admin features
function requireRole(role) {
  return (req, res, next) =>
    req.user.roles.includes(role) ? next() : res.status(403).end();
}
app.delete('/users/:id', requireLogin, requireRole('admin'), deleteUser);
```

```figure
type: flow
caption: "Cada petición."
items:
  - label: "¿Quién eres?"
    note: "Autenticación."
    icon: user
  - label: "¿Qué haces?"
    note: "Acción y recurso."
    icon: file
  - label: "¿Permitido?"
    note: "Revisa rol y dueño."
    icon: lock
  - label: "Sí o denegar"
    note: "403 o 404 si no."
    icon: check
```

```figure
type: layers
caption: "Modelos."
items:
  - label: "RBAC"
    note: "Permisos por rol: admin, editor."
    icon: user
  - label: "ABAC"
    note: "Reglas por atributos: dueño, departamento."
    icon: gear
  - label: "Comprobar propiedad"
    note: "Esta fila es tuya."
    icon: lock
```

Es el riesgo número uno de la lista OWASP. Deniega por defecto y prueba con dos usuarios distintos.

## Errores comunes

- Confiar en un ID de la URL o del cuerpo sin comprobar el dueño (IDOR).
- Ocultar botones de admin pero dejar los endpoints abiertos.
- Comprobar permisos solo en el frontend.

## Pruébalo tú mismo

Inicia sesión como usuario A, copia la URL de un recurso y ábrela como usuario B. Debe fallar.
