---
title: "Sessioni e token"
summary: 'Dopo il login, l''app deve ricordarti. Una sessione salva lo stato sul server; un token lo porta con te. Entrambi vanno protetti.'
---

## Ricorda l'utente in modo sicuro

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
caption: "Sessione o JWT?"
columns:
  - title: "Sessione sul server (cookie)"
    items:
      - "Stato sul server"
      - "Facile da revocare"
      - "Richiede storage condiviso quando scala"
  - title: "Token JWT"
    items:
      - "Stato dentro il token"
      - "Scala senza lookup"
      - "Difficile da revocare, quindi breve durata"
```

```figure
type: layers
caption: "Opzioni del cookie."
items:
  - label: "HttpOnly"
    note: "Nascosto al codice della pagina."
    icon: lock
  - label: "Secure"
    note: "Solo HTTPS."
    icon: globe
  - label: "SameSite"
    note: "Limita l'invio tra siti."
    icon: check
  - label: "Scadenza"
    note: "Non per sempre."
    icon: warning
```

## Errori comuni

- Salvare token in `localStorage`, dove qualsiasi bug XSS può leggerli.
- Token che non scadono mai o nessun modo di fare logout.
- Accettare un JWT con algoritmo "none" o fidarsi del suo contenuto senza verificare la firma.

## Provalo tu stesso

Fai il login nella tua app, apri gli strumenti del browser e controlla le opzioni del cookie di sessione.
