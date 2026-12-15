---
title: 'Sessions and tokens'
summary: 'After login, the app needs to remember you. A session stores state on the server; a token carries it with you. Both must be protected.'
resources:
  - type: docs
    title: 'Session management'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
  - type: docs
    title: 'Cookies (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
---

## Remember the user safely

```javascript
// Session cookie (server remembers you)
res.cookie('sid', sessionId, {
  httpOnly: true,     // JavaScript cannot read it (blocks theft via XSS)
  secure: true,       // only over HTTPS
  sameSite: 'lax',    // not sent on most cross-site requests (helps against CSRF)
  maxAge: 1000 * 60 * 60 * 8
});

// JWT (token carries the claims, signed by the server)
const token = jwt.sign({ sub: user.id, role: 'user' }, SECRET, { expiresIn: '15m' });

// Verify on every request
const claims = jwt.verify(token, SECRET, { algorithms: ['HS256'] });   // fix the algorithm

// Rules: short expiry, refresh tokens that can be revoked,
// never put secrets in a JWT (it is only encoded, not encrypted)
```

```figure
type: compare
caption: "Session or JWT?"
columns:
  - title: "Server session (cookie)"
    items:
      - "State on the server"
      - "Easy to revoke"
      - "Needs shared storage when scaling"
  - title: "JWT token"
    items:
      - "State inside the token"
      - "Scales without a lookup"
      - "Hard to revoke, so keep it short-lived"
```

```figure
type: layers
caption: "Cookie flags."
items:
  - label: "HttpOnly"
    note: "Hidden from page code."
    icon: lock
  - label: "Secure"
    note: "HTTPS only."
    icon: globe
  - label: "SameSite"
    note: "Limits cross-site sending."
    icon: check
  - label: "Expiry"
    note: "Not forever."
    icon: warning
```

## Common mistakes

- Storing tokens in `localStorage`, where any XSS bug can read them.
- Tokens that never expire, or no way to log out.
- Accepting a JWT with the algorithm "none" or trusting its payload without checking the signature.

## Try it yourself

Log in to your app, open the browser tools, and check the flags on your session cookie.
