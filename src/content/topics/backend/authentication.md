---
title: 'Authentication'
summary: 'Authentication answers one question: who are you? The user proves their identity, and the server remembers it for later requests.'
resources:
  - type: docs
    title: 'HTTP authentication (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication
  - type: docs
    title: 'OWASP authentication cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
---

## Prove who you are

A user sends credentials once, such as email and password. The server checks them and gives back something to show on later requests: a session id or a token.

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
caption: "Login, then use the token."
items:
  - label: "Login"
    note: "Email and password."
    icon: user
  - label: "Server checks"
    note: "Compares with stored hash."
    icon: lock
  - label: "Token issued"
    note: "Short life."
    icon: file
  - label: "Next requests"
    note: "Send the token."
    icon: check
```

```figure
type: compare
caption: "Sessions or tokens?"
columns:
  - title: "Server session"
    items:
      - "State stored on the server"
      - "Easy to revoke"
      - "Needs shared storage when scaling"
  - title: "Signed token (JWT)"
    items:
      - "State inside the token"
      - "No lookup needed"
      - "Hard to revoke, so keep it short-lived"
```

## Common mistakes

- Saying whether the email or the password was wrong. Use one message.
- Tokens that never expire.
- Storing secrets in the token. It is only signed, not hidden.

## Try it yourself

Add a `/login` endpoint and a protected `/me` endpoint to a small API. Test that `/me` returns 401 without a token.
