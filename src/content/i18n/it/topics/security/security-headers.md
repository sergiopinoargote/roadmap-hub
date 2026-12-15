---
title: "Header di sicurezza"
summary: 'Gli header di sicurezza sono istruzioni che il server invia perché il browser attivi protezioni extra. Sono economici e molto efficaci.'
---

## Chiedi aiuto al browser

```nginx
# Security headers (nginx example)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

# Express: let Helmet set sensible defaults
#   import helmet from 'helmet';
#   app.use(helmet());

# Test your site: securityheaders.com or the browser's network tab
```

```figure
type: layers
caption: "Header chiave."
items:
  - label: "Content-Security-Policy"
    note: "Cosa può caricarsi ed eseguirsi."
    icon: lock
  - label: "Strict-Transport-Security"
    note: "Usa sempre HTTPS."
    icon: globe
  - label: "X-Content-Type-Options"
    note: "Niente indovinare il tipo."
    icon: file
  - label: "Referrer-Policy"
    note: "Limita le fughe di URL."
    icon: gear
  - label: "frame-ancestors"
    note: "Ferma il clickjacking."
    icon: warning
```

```figure
type: flow
caption: "Introdurre una CSP in sicurezza."
items:
  - label: "Modalità solo report"
    note: "Osserva, non bloccare."
    icon: file
  - label: "Correggi le violazioni"
    note: "Rimuovi il codice inline."
    icon: code
  - label: "Applica"
    note: "Attiva il blocco."
    icon: lock
```

## Errori comuni

- Impostare `script-src *` o `unsafe-inline`, che rende la CSP quasi inutile.
- Attivare HSTS su un sito non ancora completamente HTTPS.
- Aggiungere header solo su alcune rotte.

## Provalo tu stesso

Scansiona il tuo sito con securityheaders.com, aggiungi Helmet o le righe nginx e scansiona di nuovo.
