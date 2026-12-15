---
title: 'Sessions and cookies'
summary: 'A cookie is a small piece of data the browser stores and sends back automatically. A session uses a cookie to recognise a logged-in user.'
resources:
  - type: docs
    title: 'HTTP cookies (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
  - type: docs
    title: 'Session management cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
---

## A badge the browser carries

After login, the server creates a **session** (data kept on the server) and sends the browser a cookie with only the session id. The browser sends that cookie with every request, so the server knows who it is.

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
caption: "How a session works."
items:
  - label: "Login"
    note: "Server makes a session."
    icon: server
  - label: "Set-Cookie"
    note: "Browser stores the id."
    icon: browser
  - label: "Each request"
    note: "Cookie is sent back."
    icon: globe
  - label: "Lookup"
    note: "Server finds the user."
    icon: check
```

```figure
type: layers
caption: "Cookie settings that matter."
items:
  - label: "HttpOnly"
    note: "Scripts cannot read it."
    icon: lock
  - label: "Secure"
    note: "HTTPS only."
    icon: lock
  - label: "SameSite"
    note: "Limits cross-site sending."
    icon: gear
  - label: "Max-Age"
    note: "When it expires."
    icon: file
```

## Common mistakes

- Cookies without `HttpOnly` and `Secure`.
- Storing the whole user in the cookie instead of an id.
- No expiry and no logout that destroys the session.

## Try it yourself

In DevTools, open Application, then Cookies. Log in to a site you build and check each flag on the session cookie.
