---
title: "CDN"
summary: 'Una CDN guarda copias de tus archivos estáticos en servidores de todo el mundo, así los usuarios descargan desde un lugar cercano y tu servidor de origen recibe menos carga.'
---

## Acerca los archivos al usuario

```text
CDN (Content Delivery Network): copies of your files in many cities

Without CDN:  user in Tokyo ---- 9,000 km ----> your server in Frankfurt  (~250 ms)
With CDN:     user in Tokyo -> edge server in Tokyo (~10 ms)
                               (on a miss it fetches from your origin, then keeps a copy)

What to put on a CDN: images, CSS, JS, video, fonts, downloads, even full static pages.

# Response headers that control it
Cache-Control: public, max-age=31536000, immutable   # file name has a hash: app.4f9a1c.js
Cache-Control: public, max-age=60                    # HTML that changes now and then
Cache-Control: private, no-store                     # personal data: never cache

Cache busting: new file name per version (app.4f9a1c.js), or purge the CDN.
Extras: HTTPS, DDoS protection, image resizing, running small code at the edge.
```

```figure
type: flow
caption: "Con una CDN."
items:
  - label: "Usuario"
    note: "En cualquier lugar."
    icon: user
  - label: "Borde más cercano"
    note: "¿Tiene copia?"
    icon: cloud
  - label: "Origen (si falla)"
    note: "Tu servidor."
    icon: server
  - label: "El borde guarda copia"
    note: "El siguiente usuario va rápido."
    icon: check
```

```figure
type: compare
caption: "Reglas de caché."
columns:
  - title: "Archivos estáticos con hash"
    items:
      - "Caché de un año"
      - "Nombre nuevo por versión"
      - "Nunca desactualizados"
  - title: "Páginas personales"
    items:
      - "private o no-store"
      - "Nunca en una caché compartida"
      - "Evita filtraciones"
```

## Errores comunes

- Cachear páginas personales en una CDN compartida.
- Caché larga con nombre de archivo fijo, y los usuarios conservan el archivo viejo.
- Olvidar que la primera petición tras una purga va al origen.

## Pruébalo tú mismo

Pon un sitio detrás de una CDN y compara el tiempo de carga de una imagen desde lejos, con y sin ella.
