---
title: "Sicurezza nella progettazione"
summary: 'I sistemi sicuri usano più livelli: identità forte, controlli di accesso sul server, cifratura, validazione degli input, reti private, segreti protetti e buoni log.'
---

## Difesa in profondità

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
caption: "Livelli di difesa."
items:
  - label: "Identità e accesso"
    note: "Chi sei e cosa puoi fare."
    icon: user
  - label: "Cifratura"
    note: "In transito e a riposo."
    icon: lock
  - label: "Input e rete"
    note: "Valida, isola."
    icon: globe
  - label: "Segreti e aggiornamenti"
    note: "Vault, patch."
    icon: gear
  - label: "Audit"
    note: "Log e allarmi."
    icon: file
```

```figure
type: compare
caption: "Confine di fiducia."
columns:
  - title: "Non fidarti mai"
    items:
      - "Di nulla proveniente dal client"
      - "Di prezzi, ruoli, id inviati dagli utenti"
      - "Di input non validato"
  - title: "Fai sempre sul server"
    items:
      - "Controllare proprietà e ruolo"
      - "Validare ed effettuare l'escape"
      - "Registrare le azioni sensibili"
```

## Errori comuni

- Controllare i permessi solo nell'interfaccia.
- Lasciare un servizio interno o un database aperto a internet.
- Segreti salvati in git o scritti nei log.

## Provalo tu stesso

Rivedi un endpoint ed elenca chi può chiamarlo, cosa può toccare e dove viene validato l'input.
