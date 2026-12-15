---
title: "Controllo degli accessi errato"
summary: 'Il controllo degli accessi decide cosa può fare ogni utente. Va verificato sul server a ogni richiesta, mai solo nell''interfaccia.'
---

## Aver fatto il login non significa essere autorizzati

```javascript
// BROKEN: only checks that the user is logged in
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  res.json(invoice);                       // any user can read any invoice (IDOR)
});

// FIXED: check ownership on the server, every time
app.get('/invoices/:id', requireLogin, async (req, res) => {
  const invoice = await db.invoices.findById(req.params.id);
  if (!invoice || invoice.ownerId !== req.user.id) {
    return res.status(404).end();          // do not reveal that it exists
  }
  res.json(invoice);
});

// Role check for admin features
function requireRole(role) {
  return (req, res, next) =>
    req.user.roles.includes(role) ? next() : res.status(403).end();
}
app.delete('/users/:id', requireLogin, requireRole('admin'), deleteUser);
```

```figure
type: flow
caption: "Ogni richiesta."
items:
  - label: "Chi sei?"
    note: "Autenticazione."
    icon: user
  - label: "Cosa fai?"
    note: "Azione e risorsa."
    icon: file
  - label: "Consentito?"
    note: "Controlla ruolo e proprietario."
    icon: lock
  - label: "Sì o nega"
    note: "403 o 404 se no."
    icon: check
```

```figure
type: layers
caption: "Modelli."
items:
  - label: "RBAC"
    note: "Permessi per ruolo: admin, editor."
    icon: user
  - label: "ABAC"
    note: "Regole per attributi: proprietario, reparto."
    icon: gear
  - label: "Controllo della proprietà"
    note: "Questa riga è tua."
    icon: lock
```

È il rischio numero uno dell'elenco OWASP. Nega per impostazione predefinita e testa con due utenti diversi.

## Errori comuni

- Fidarsi di un ID dall'URL o dal corpo senza controllare il proprietario (IDOR).
- Nascondere i pulsanti admin ma lasciare aperti gli endpoint.
- Controllare i permessi solo nel frontend.

## Provalo tu stesso

Fai il login come utente A, copia l'URL di una risorsa e aprila come utente B. Deve fallire.
