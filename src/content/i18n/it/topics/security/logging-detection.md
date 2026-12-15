---
title: "Logging e rilevamento"
summary: 'Non puoi fermare ciò che non vedi. Buoni log e allarmi mostrano gli attacchi presto e aiutano a capire cosa è successo dopo.'
---

## Vedilo, poi reagisci

```javascript
// Structured logs: easy to search and alert on
logger.info({
  event: 'login_failed',
  userId: 'u_123',
  ip: req.ip,
  reason: 'bad_password',
  requestId: req.id
});

// Log: logins (success and failure), permission denials, password changes,
//      admin actions, data exports, validation errors
// Do NOT log: passwords, tokens, full card numbers, personal data you do not need

// Detection idea (pseudo-query)
// more than 10 login_failed from one ip in 5 minutes  -> alert
// login success from a new country right after a failure -> alert
// admin_action outside business hours                   -> alert
```

```figure
type: flow
caption: "Dall'evento all'azione."
items:
  - label: "Registra eventi di sicurezza"
    note: "Strutturati e con orario."
    icon: file
  - label: "Raccogli in un punto centrale"
    note: "Lontano dal server."
    icon: cloud
  - label: "Rileva schemi"
    note: "Regole e allarmi."
    icon: warning
  - label: "Rispondi"
    note: "Indaga e blocca."
    icon: gear
```

```figure
type: compare
caption: "Cosa registrare e cosa no?"
columns:
  - title: "Registrare"
    items:
      - "Login e fallimenti"
      - "Permessi negati"
      - "Azioni di amministrazione"
  - title: "Mai registrare"
    items:
      - "Password e token"
      - "Numeri di carta completi"
      - "Dati personali non necessari"
```

Invia i log in un posto separato. Un attaccante che entra nel server proverà a cancellare i log locali.

## Errori comuni

- Registrare tutto, così nessuno trova le righe utili.
- Allarmi che nessuno legge, finché nessuno si fida più.
- Log senza id richiesta né fuso orario, il che rende impossibile una cronologia.

## Provalo tu stesso

Aggiungi un log strutturato per i login falliti e scrivi la regola di allarme che vorresti ti svegliasse.
