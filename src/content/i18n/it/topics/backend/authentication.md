---
title: "Autenticazione"
summary: 'L''autenticazione risponde a una domanda: chi sei? L''utente prova la propria identità e il server la ricorda nelle richieste successive.'
---

## Dimostra chi sei

Un utente invia le credenziali una volta, come email e password. Il server le controlla e restituisce qualcosa da mostrare nelle richieste successive: un id di sessione o un token.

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
caption: "Login, poi uso del token."
items:
  - label: "Login"
    note: "Email e password."
    icon: user
  - label: "Il server controlla"
    note: "Confronta con l'hash salvato."
    icon: lock
  - label: "Token emesso"
    note: "A vita breve."
    icon: file
  - label: "Richieste successive"
    note: "Inviano il token."
    icon: check
```

```figure
type: compare
caption: "Sessioni o token?"
columns:
  - title: "Sessione sul server"
    items:
      - "Stato salvato sul server"
      - "Facile da revocare"
      - "Richiede archivio condiviso quando si scala"
  - title: "Token firmato (JWT)"
    items:
      - "Stato dentro il token"
      - "Nessuna ricerca necessaria"
      - "Difficile da revocare, quindi tienilo breve"
```

## Errori comuni

- Dire se era sbagliata l'email o la password. Usa un solo messaggio.
- Token che non scadono mai.
- Mettere segreti nel token. È solo firmato, non nascosto.

## Provalo tu stesso

Aggiungi un endpoint `/login` e un `/me` protetto a una piccola API. Verifica che `/me` restituisca 401 senza token.
