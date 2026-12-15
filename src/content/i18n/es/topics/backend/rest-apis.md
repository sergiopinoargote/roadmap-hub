---
title: "APIs REST"
summary: 'Una API REST expone cosas (recursos) en URL y usa métodos HTTP para actuar sobre ellas. Es predecible y fácil de usar.'
---

## Sustantivos en las URL, verbos en los métodos

Nombra las URL con **cosas** (`/users`, `/orders`). El método HTTP indica la acción. Así la API es fácil de adivinar.

```http
GET    /users          list users
POST   /users          create a user
GET    /users/7        read user 7
PUT    /users/7        replace user 7
PATCH  /users/7        change part of user 7
DELETE /users/7        delete user 7
GET    /users/7/orders list orders of user 7
```

```js
import express from 'express';
const app = express();
app.use(express.json());

const users = [{ id: 7, name: 'Ana' }];

app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

app.post('/users', (req, res) => {
  const user = { id: Date.now(), name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});
```

```figure
type: flow
caption: "Anatomía de una llamada."
items:
  - label: "Cliente"
    note: "POST /users con JSON."
    icon: browser
  - label: "API"
    note: "Valida y guarda."
    icon: server
  - label: "Respuesta"
    note: "201 y el nuevo usuario."
    icon: check
```

```figure
type: compare
caption: "¿Buenos o malos nombres de URL?"
columns:
  - title: "Buenos"
    items:
      - "/users/7"
      - "/users/7/orders"
      - "Sustantivos en plural, sin verbos"
  - title: "Malos"
    items:
      - "/getUser?id=7"
      - "/createNewUser"
      - "Verbos en la ruta"
```

## Errores comunes

- Verbos en las URL como `/deleteUser`.
- Devolver 200 en todos los casos, incluso errores.
- Cambiar la forma de las respuestas sin avisar a los clientes.

## Pruébalo tú mismo

Diseña las URL y métodos para un blog: posts, comentarios de un post y likes. Escríbelos como la tabla de arriba.
