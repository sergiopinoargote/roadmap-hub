---
title: 'HTTPS and TLS'
summary: 'TLS encrypts the connection between browser and server, proves the server is the real one, and detects tampering. It is what makes the "S" in HTTPS.'
resources:
  - type: docs
    title: 'TLS cheat sheet'
    url: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
  - type: docs
    title: 'Strict-Transport-Security (MDN)'
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
---

## A private, verified line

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
caption: "The handshake in short."
items:
  - label: "Hello"
    note: "Browser lists what it supports."
    icon: browser
  - label: "Certificate"
    note: "Server proves its identity."
    icon: lock
  - label: "Key agreement"
    note: "Both make a secret key."
    icon: gear
  - label: "Encrypted traffic"
    note: "Nobody in the middle can read it."
    icon: check
```

```figure
type: layers
caption: "What TLS gives you."
items:
  - label: "Confidentiality"
    note: "Data is encrypted."
    icon: lock
  - label: "Integrity"
    note: "Changes are detected."
    icon: check
  - label: "Authentication"
    note: "The server is who it says."
    icon: server
```

Certificates are signed by trusted authorities. Let's Encrypt gives them free and automatically.

## Common mistakes

- Letting a certificate expire. Automate renewal and monitor it.
- Turning off certificate verification "just to make it work".
- Keeping old protocol versions enabled.

## Try it yourself

Run the `openssl s_client` command against your favorite site and find the issuer and the expiry date.
