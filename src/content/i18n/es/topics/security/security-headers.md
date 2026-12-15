---
title: "Cabeceras de seguridad"
summary: 'Las cabeceras de seguridad son instrucciones que tu servidor envía para que el navegador active protecciones extra. Son baratas y muy eficaces.'
---

## Pide ayuda al navegador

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
caption: "Cabeceras clave."
items:
  - label: "Content-Security-Policy"
    note: "Qué puede cargarse y ejecutarse."
    icon: lock
  - label: "Strict-Transport-Security"
    note: "Usar siempre HTTPS."
    icon: globe
  - label: "X-Content-Type-Options"
    note: "Sin adivinar el tipo."
    icon: file
  - label: "Referrer-Policy"
    note: "Limita fugas de URL."
    icon: gear
  - label: "frame-ancestors"
    note: "Frena el clickjacking."
    icon: warning
```

```figure
type: flow
caption: "Cómo desplegar una CSP con seguridad."
items:
  - label: "Modo solo informe"
    note: "Observa, no bloquees."
    icon: file
  - label: "Arregla las violaciones"
    note: "Quita el código en línea."
    icon: code
  - label: "Aplica"
    note: "Activa el bloqueo."
    icon: lock
```

## Errores comunes

- Poner `script-src *` o `unsafe-inline`, lo que deja la CSP casi inútil.
- Activar HSTS en un sitio que aún no es totalmente HTTPS.
- Añadir cabeceras solo en algunas rutas.

## Pruébalo tú mismo

Escanea tu sitio con securityheaders.com, añade Helmet o las líneas de nginx y escanea otra vez.
