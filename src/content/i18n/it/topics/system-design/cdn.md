---
title: "CDN"
summary: 'Una CDN conserva copie dei tuoi file statici su server in tutto il mondo, così gli utenti scaricano da un posto vicino e il tuo server di origine riceve meno carico.'
---

## Avvicina i file all'utente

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
  - label: "Utente"
    note: "Ovunque."
    icon: user
  - label: "Edge più vicino"
    note: "Ha una copia?"
    icon: cloud
  - label: "Origine (se manca)"
    note: "Il tuo server."
    icon: server
  - label: "L'edge salva una copia"
    note: "Il prossimo utente è veloce."
    icon: check
```

```figure
type: compare
caption: "Regole di cache."
columns:
  - title: "File statici con hash"
    items:
      - "Cache di un anno"
      - "Nome nuovo per versione"
      - "Mai obsoleti"
  - title: "Pagine personali"
    items:
      - "private o no-store"
      - "Mai su cache condivisa"
      - "Evita fughe di dati"
```

## Errori comuni

- Mettere in cache pagine personali su una CDN condivisa.
- Cache lunga con nome file fisso, così gli utenti tengono il file vecchio.
- Dimenticare che la prima richiesta dopo un purge va all'origine.

## Provalo tu stesso

Metti un sito dietro una CDN e confronta il tempo di caricamento di un'immagine da lontano, con e senza.
