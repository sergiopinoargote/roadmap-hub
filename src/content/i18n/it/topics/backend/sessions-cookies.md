---
title: "Sessioni e cookie"
summary: 'Un cookie è un piccolo dato che il browser conserva e rimanda automaticamente. Una sessione usa un cookie per riconoscere un utente che ha fatto l''accesso.'
---

## Un badge che porta il browser

Dopo il login, il server crea una **sessione** (dati conservati sul server) e invia al browser un cookie con solo l'id della sessione. Il browser invia quel cookie a ogni richiesta, così il server sa chi è.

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
caption: "Come funziona una sessione."
items:
  - label: "Login"
    note: "Il server crea una sessione."
    icon: server
  - label: "Set-Cookie"
    note: "Il browser salva l'id."
    icon: browser
  - label: "Ogni richiesta"
    note: "Il cookie viene rimandato."
    icon: globe
  - label: "Ricerca"
    note: "Il server trova l'utente."
    icon: check
```

```figure
type: layers
caption: "Impostazioni del cookie che contano."
items:
  - label: "HttpOnly"
    note: "Gli script non possono leggerlo."
    icon: lock
  - label: "Secure"
    note: "Solo HTTPS."
    icon: lock
  - label: "SameSite"
    note: "Limita l'invio tra siti."
    icon: gear
  - label: "Max-Age"
    note: "Quando scade."
    icon: file
```

## Errori comuni

- Cookie senza `HttpOnly` e `Secure`.
- Salvare l'intero utente nel cookie invece di un id.
- Nessuna scadenza e nessun logout che distrugga la sessione.

## Provalo tu stesso

In DevTools, apri Application, poi Cookies. Accedi a un sito che costruisci e controlla ogni flag del cookie di sessione.
