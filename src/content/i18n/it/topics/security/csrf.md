---
title: "Cross-site request forgery"
summary: 'Il CSRF inganna il tuo browser a inviare una richiesta a un sito in cui hai fatto il login. Il sito deve verificare che la richiesta venga davvero dalle sue pagine.'
---

## Il browser invia i cookie al posto tuo

```html
<!-- Evil page, while you are logged in to bank.example in another tab -->
<form action="https://bank.example/transfer" method="POST" id="f">
  <input name="to" value="attacker"> <input name="amount" value="1000">
</form>
<!-- The browser sends your bank cookie automatically with this request -->

// Defenses (server side)
// 1. SameSite cookies: Lax or Strict stops most cross-site sends
res.cookie('sid', id, { httpOnly: true, secure: true, sameSite: 'lax' });

// 2. CSRF token: a secret value the attacker's page cannot know
// <input type="hidden" name="_csrf" value="{{ token }}">
if (req.body._csrf !== req.session.csrfToken) return res.status(403).end();

// 3. Never change data with GET. Use POST, PUT, DELETE.
// 4. For APIs using Authorization headers (not cookies) CSRF does not apply.
```

```figure
type: flow
caption: "Un attacco CSRF."
items:
  - label: "Sei connesso"
    note: "Cookie della banca nel browser."
    icon: user
  - label: "Visiti una pagina malevola"
    note: "Form nascosto."
    icon: warning
  - label: "Il browser invia la richiesta"
    note: "Con il tuo cookie."
    icon: browser
  - label: "La banca obbedisce"
    note: "Il denaro si sposta."
    icon: database
```

```figure
type: layers
caption: "Difese."
items:
  - label: "Cookie SameSite"
    note: "Lax o Strict."
    icon: lock
  - label: "Token CSRF"
    note: "Segreto per sessione."
    icon: check
  - label: "Controllare l'header Origin"
    note: "Rifiutare origini estranee."
    icon: globe
  - label: "Nessun cambio di stato su GET"
    note: "Usa POST o PUT."
    icon: gear
```

## Errori comuni

- Usare link GET per azioni come eliminare o trasferire.
- Condividere un unico token CSRF fisso per tutti.
- Disattivare la protezione CSRF del framework per "risolvere" un errore.

## Provalo tu stesso

Trova dove il tuo framework attiva la protezione CSRF e invia un form senza token per vederlo rifiutato.
