---
title: "HTTPS y TLS"
summary: 'TLS cifra la conexión entre navegador y servidor, demuestra que el servidor es el verdadero y detecta manipulaciones. Es lo que hay detrás de la "S" de HTTPS.'
---

## Una línea privada y verificada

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
caption: "El handshake en resumen."
items:
  - label: "Hello"
    note: "El navegador lista lo que soporta."
    icon: browser
  - label: "Certificado"
    note: "El servidor prueba su identidad."
    icon: lock
  - label: "Acuerdo de claves"
    note: "Ambos crean una clave secreta."
    icon: gear
  - label: "Tráfico cifrado"
    note: "Nadie en medio puede leerlo."
    icon: check
```

```figure
type: layers
caption: "Lo que te da TLS."
items:
  - label: "Confidencialidad"
    note: "Los datos van cifrados."
    icon: lock
  - label: "Integridad"
    note: "Se detectan cambios."
    icon: check
  - label: "Autenticación"
    note: "El servidor es quien dice ser."
    icon: server
```

Los certificados los firman autoridades de confianza. Let's Encrypt los da gratis y de forma automática.

## Errores comunes

- Dejar que un certificado expire. Automatiza la renovación y monitorízala.
- Desactivar la verificación de certificados "solo para que funcione".
- Mantener activas versiones antiguas del protocolo.

## Pruébalo tú mismo

Ejecuta el comando `openssl s_client` contra tu sitio favorito y encuentra el emisor y la fecha de expiración.
