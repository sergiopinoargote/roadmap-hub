---
title: "Autorización"
summary: 'La autorización responde: ¿qué tienes permitido hacer? Se ejecuta después de la autenticación, en cada petición.'
---

## Quién puede hacer qué

Saber quién es el usuario no significa que pueda hacerlo todo. Comprueba los permisos en el **servidor**, para cada acción y cada recurso.

```js
const permissions = {
  admin:  ['read', 'write', 'delete'],
  editor: ['read', 'write'],
  viewer: ['read'],
};

function can(user, action) {
  return permissions[user.role]?.includes(action) ?? false;
}

// Check the role AND the ownership
app.delete('/posts/:id', requireAuth, async (req, res) => {
  const post = await getPost(req.params.id);
  if (!post) return res.status(404).end();

  const isOwner = post.authorId === req.user.id;
  if (!isOwner && !can(req.user, 'delete')) {
    return res.status(403).json({ error: 'Not allowed' });
  }
  await removePost(post.id);
  res.status(204).end();
});
```

```figure
type: flow
caption: "Dos comprobaciones separadas."
items:
  - label: "Autenticación"
    note: "¿Quién eres?"
    icon: user
  - label: "Autorización"
    note: "¿Puedes hacer esto?"
    icon: lock
  - label: "Acción"
    note: "Permitida, o 403."
    icon: check
```

```figure
type: compare
caption: "¿Por rol o por propiedad?"
columns:
  - title: "Por rol"
    items:
      - "admin, editor, viewer"
      - "Simple de gestionar"
      - "Bueno para funciones"
  - title: "Por propiedad"
    items:
      - "Solo el autor puede editar"
      - "Comprueba el recurso"
      - "Necesario para datos de usuarios"
```

## Errores comunes

- Ocultar un botón en la interfaz y llamarlo seguridad. La API también debe comprobar.
- Confiar en un `id` o `role` enviado por el cliente.
- Olvidar la comprobación de propiedad, y que los usuarios lean los datos de otros.

## Pruébalo tú mismo

Para una API de notas, escribe la regla de quién puede leer, editar y borrar una nota. Luego comprueba que el usuario B no puede tocar la nota del usuario A.
