---
title: "Autenticazione"
summary: 'L''autenticazione dimostra chi è un utente. Usa strumenti collaudati, fai l''hash delle password, limita i tentativi e aggiungi un secondo fattore quando puoi.'
---

## Dimostra chi sei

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
caption: "Fattori di prova."
items:
  - label: "Qualcosa che sai"
    note: "Password, PIN."
    icon: lock
  - label: "Qualcosa che hai"
    note: "Telefono, chiave di sicurezza."
    icon: phone
  - label: "Qualcosa che sei"
    note: "Impronta, volto."
    icon: user
```

```figure
type: compare
caption: "Costruirlo o usare un servizio?"
columns:
  - title: "Costruirlo tu"
    items:
      - "Controllo totale"
      - "Facile sbagliare"
      - "Ti porti tutto il rischio"
  - title: "Usare un provider collaudato"
    items:
      - "Flussi testati (OAuth, passkey, MFA)"
      - "Meno codice da proteggere"
      - "Dipendenza da un fornitore"
```

Ancora meglio: le **passkey** (WebAuthn) sostituiscono le password con chiavi che non si possono rubare con il phishing.

## Errori comuni

- Dire separatamente "email non trovata" o "password errata". Usa un solo messaggio.
- Nessun limite ai tentativi di login.
- Inventare la tua crittografia o il tuo schema di login.

## Provalo tu stesso

Aggiungi limitazione delle richieste e un messaggio di errore generico a una rotta di login e prova 20 password sbagliate.
