---
title: "Códigos de estado"
summary: 'Un código de estado es un número de 3 dígitos que dice al cliente cómo fue una petición. El primer dígito indica la familia.'
---

## Un número que dice qué pasó

Devuelve siempre el código correcto. Los clientes y herramientas dependen de él, no solo del mensaje.

```figure
type: layers
caption: "Las cinco familias."
items:
  - label: "2xx"
    note: "Éxito."
    icon: check
  - label: "3xx"
    note: "Redirección."
    icon: globe
  - label: "4xx"
    note: "El cliente se equivocó."
    icon: warning
  - label: "5xx"
    note: "El servidor se equivocó."
    icon: server
```

```text
200 OK            it worked
201 Created       a new thing exists
204 No Content    worked, nothing to send back
301 Moved         the URL changed for good
304 Not Modified  use your cached copy
400 Bad Request   your input is wrong
401 Unauthorized  you are not logged in
403 Forbidden     logged in, but not allowed
404 Not Found     it does not exist
409 Conflict      clashes with current state
429 Too Many      slow down
500 Server Error  our bug
503 Unavailable   try again later
```

```figure
type: compare
caption: "¿401 o 403?"
columns:
  - title: "401"
    items:
      - "No autenticado"
      - "Login ausente o incorrecto"
      - "Pide al usuario que inicie sesión"
  - title: "403"
    items:
      - "Autenticado pero sin permiso"
      - "Permiso incorrecto"
      - "Iniciar sesión otra vez no ayuda"
```

## Errores comunes

- Devolver 200 con un mensaje de error dentro.
- Usar 500 para datos incorrectos del usuario. Eso es un 4xx.
- Confundir 401 y 403.

## Pruébalo tú mismo

Para un endpoint "borrar un post", lista el código de cada caso: éxito, post inexistente, no es el autor, no ha iniciado sesión.
