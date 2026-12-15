---
title: "API REST"
summary: 'Un''API REST espone cose (risorse) a degli URL e usa i metodi HTTP per agire su di esse. È prevedibile e facile da usare.'
---

## Nomi negli URL, verbi nei metodi

Dai agli URL i nomi delle **cose** (`/users`, `/orders`). Il metodo HTTP indica l'azione. Così l'API è facile da intuire.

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
caption: "Anatomia di una chiamata."
items:
  - label: "Client"
    note: "POST /users con JSON."
    icon: browser
  - label: "API"
    note: "Valida e salva."
    icon: server
  - label: "Risposta"
    note: "201 e il nuovo utente."
    icon: check
```

```figure
type: compare
caption: "Buoni o cattivi nomi di URL?"
columns:
  - title: "Buoni"
    items:
      - "/users/7"
      - "/users/7/orders"
      - "Nomi al plurale, senza verbi"
  - title: "Cattivi"
    items:
      - "/getUser?id=7"
      - "/createNewUser"
      - "Verbi nel percorso"
```

## Errori comuni

- Verbi negli URL come `/deleteUser`.
- Restituire 200 in ogni caso, anche per gli errori.
- Cambiare la forma delle risposte senza avvisare i client.

## Provalo tu stesso

Progetta gli URL e i metodi per un blog: post, commenti di un post e like. Scrivili come nella tabella sopra.
