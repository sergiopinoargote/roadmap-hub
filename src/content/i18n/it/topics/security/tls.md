---
title: "HTTPS e TLS"
summary: 'TLS cifra la connessione tra browser e server, dimostra che il server è quello vero e rileva manomissioni. È ciò che sta dietro la "S" di HTTPS.'
---

## Una linea privata e verificata

```bash
# See the certificate and protocol of a site
openssl s_client -connect example.com:443 -servername example.com </dev/null | head -n 20

# Free certificate with Let's Encrypt (certbot + nginx)
sudo certbot --nginx -d example.com -d www.example.com
sudo certbot renew --dry-run          # check that auto-renewal works

# nginx: modern settings
ssl_protocols TLSv1.2 TLSv1.3;         # no SSLv3, TLS 1.0 or 1.1
# redirect HTTP to HTTPS
server { listen 80; return 301 https://$host$request_uri; }

# Node: fetch verifies certificates by default. Never disable that:
#   NODE_TLS_REJECT_UNAUTHORIZED=0     <- do not do this
```

```figure
type: flow
caption: "L'handshake in breve."
items:
  - label: "Hello"
    note: "Il browser elenca cosa supporta."
    icon: browser
  - label: "Certificato"
    note: "Il server prova la sua identità."
    icon: lock
  - label: "Accordo sulle chiavi"
    note: "Entrambi creano una chiave segreta."
    icon: gear
  - label: "Traffico cifrato"
    note: "Nessuno nel mezzo può leggerlo."
    icon: check
```

```figure
type: layers
caption: "Cosa ti dà TLS."
items:
  - label: "Riservatezza"
    note: "I dati sono cifrati."
    icon: lock
  - label: "Integrità"
    note: "Le modifiche vengono rilevate."
    icon: check
  - label: "Autenticazione"
    note: "Il server è chi dice di essere."
    icon: server
```

I certificati sono firmati da autorità fidate. Let's Encrypt li fornisce gratis e in automatico.

## Errori comuni

- Lasciare scadere un certificato. Automatizza il rinnovo e monitoralo.
- Disattivare la verifica dei certificati "solo per farlo funzionare".
- Tenere attive versioni vecchie del protocollo.

## Provalo tu stesso

Esegui il comando `openssl s_client` sul tuo sito preferito e trova l'emittente e la data di scadenza.
