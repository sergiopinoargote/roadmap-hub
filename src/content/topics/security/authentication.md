---
title: 'Authentication'
summary: 'Authentication proves who a user is. Use proven tools, hash passwords, limit attempts, and add a second factor when you can.'
resources:
  - type: docs
    title: 'Authentication cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
  - type: docs
    title: 'Multi-factor authentication'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html
---

## Prove who you are

```javascript
// Authentication = "Who are you?"   Authorization = "What may you do?"

// Login endpoint (Node.js, simplified)
app.post('/login', rateLimit, async (req, res) => {
  const { email, password } = req.body;
  const user = await db.findUserByEmail(email);

  // Same answer and similar time whether the email exists or not
  const ok = user && await argon2.verify(user.passwordHash, password);
  if (!ok) return res.status(401).json({ error: 'Invalid email or password' });

  if (user.mfaEnabled) return res.json({ next: 'mfa' });   // second factor
  startSession(res, user.id);
  res.json({ ok: true });
});
```

```figure
type: layers
caption: "Factors of proof."
items:
  - label: "Something you know"
    note: "Password, PIN."
    icon: lock
  - label: "Something you have"
    note: "Phone, security key."
    icon: phone
  - label: "Something you are"
    note: "Fingerprint, face."
    icon: user
```

```figure
type: compare
caption: "Build it or use a service?"
columns:
  - title: "Build your own"
    items:
      - "Full control"
      - "Easy to get wrong"
      - "You carry all the risk"
  - title: "Use a proven provider"
    items:
      - "Tested flows (OAuth, passkeys, MFA)"
      - "Less code to protect"
      - "Dependency on a vendor"
```

Better still: **passkeys** (WebAuthn) replace passwords with keys that cannot be phished.

## Common mistakes

- Saying "email not found" or "wrong password" separately. Use one message.
- No limit on login attempts.
- Inventing your own crypto or login scheme.

## Try it yourself

Add rate limiting and a generic error message to a login route, then try 20 bad passwords.
