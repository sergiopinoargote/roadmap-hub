---
title: 'Security in design'
summary: 'Secure systems use several layers: strong identity, server-side access checks, encryption, input validation, private networks, protected secrets and good logging.'
resources:
  - type: docs
    title: 'OWASP Top Ten'
    url: https://owasp.org/www-project-top-ten/
  - type: docs
    title: 'Azure Architecture Center'
    url: https://learn.microsoft.com/en-us/azure/architecture/
---

## Defense in depth

```javascript
Security in system design: layers of defense

1. Identity   AuthN (who are you?) -> passwords hashed with Argon2/bcrypt, MFA, OAuth/OIDC
2. Access     AuthZ (what may you do?) -> check on the SERVER for every request
3. Transport  HTTPS/TLS everywhere, including between internal services
4. Data       encrypt at rest, minimal data, never log secrets, backups encrypted
5. Input      validate and escape everything; parameterized queries (no SQL injection)
6. Network    private subnets, only the load balancer is public, firewall rules, WAF
7. Secrets    in a vault / secrets manager, never in git; rotate keys
8. Limits     rate limiting, quotas, DDoS protection
9. Audit      log who did what; alert on strange activity
10. Updates   patch dependencies, scan for vulnerabilities

// Authorization on every request (Express)
app.delete('/documents/:id', requireAuth, async (req, res) => {
  const doc = await db.documents.find(req.params.id);
  if (!doc) return res.sendStatus(404);
  if (doc.ownerId !== req.user.id) return res.sendStatus(403);   // never trust the client
  await db.documents.delete(doc.id);
  res.sendStatus(204);
});

Principles: least privilege, defense in depth, fail closed, assume breach.
```

```figure
type: layers
caption: "Layers of defense."
items:
  - label: "Identity and access"
    note: "Who, and allowed to do what."
    icon: user
  - label: "Encryption"
    note: "In transit and at rest."
    icon: lock
  - label: "Input and network"
    note: "Validate, isolate."
    icon: globe
  - label: "Secrets and updates"
    note: "Vault, patches."
    icon: gear
  - label: "Audit"
    note: "Logs and alerts."
    icon: file
```

```figure
type: compare
caption: "Trust boundary."
columns:
  - title: "Never trust"
    items:
      - "Anything from the client"
      - "Prices, roles, ids sent by users"
      - "Unvalidated input"
  - title: "Always do on the server"
    items:
      - "Check ownership and role"
      - "Validate and escape"
      - "Log sensitive actions"
```

## Common mistakes

- Checking permissions only in the interface.
- Leaving an internal service or database open to the internet.
- Secrets committed to git or written in logs.

## Try it yourself

Review one endpoint and list who can call it, what they may touch, and where input is validated.
