---
title: "Stime a spanne"
summary: 'La stima usa numeri approssimativi per trovare la scala di un sistema: richieste al secondo, spazio di archiviazione e banda. Ti dice quale progetto è realistico.'
---

## Numeri tondi, grandi decisioni

```text
Back-of-the-envelope estimation (round numbers, powers of ten)

Useful constants
1 day = 86,400 s  (about 100,000)      1 month = 2.5 million s
1 KB = 1,000 B    1 MB = 1,000 KB      1 GB = 1,000 MB      1 TB = 1,000 GB

Example: a photo app
- 10 million daily users, each uploads 1 photo/day, 2 MB each
- Writes:   10,000,000 / 100,000 s = 100 uploads/s (peak x3 = 300/s)
- Storage:  10,000,000 x 2 MB = 20 TB per day  ->  7.3 PB per year
- Reads:    each user views 50 photos/day -> 500,000,000 / 100,000 = 5,000 reads/s
- Bandwidth: 5,000 x 2 MB = 10 GB/s out  -> needs a CDN

Conclusion: one database server is not enough; use object storage + CDN.
```

```figure
type: flow
caption: "Il metodo."
items:
  - label: "Utenti"
    note: "Quanti e quanto attivi."
    icon: user
  - label: "Al secondo"
    note: "Dividi per 100.000."
    icon: gear
  - label: "Dimensione"
    note: "Archiviazione e banda."
    icon: database
  - label: "Decidi"
    note: "Un server o molti?"
    icon: check
```

```figure
type: layers
caption: "Cosa stimare."
items:
  - label: "Richieste al secondo"
    note: "Letture e scritture."
    icon: cloud
  - label: "Archiviazione"
    note: "Al giorno e all'anno."
    icon: database
  - label: "Banda"
    note: "Dati in entrata e uscita."
    icon: globe
  - label: "Picco"
    note: "Di solito 2-3 volte la media."
    icon: warning
```

## Errori comuni

- Dimenticare che il picco di traffico supera la media.
- Confondere bit e byte, o MB e GB.
- Cercare numeri esatti invece dell'ordine di grandezza.

## Provalo tu stesso

Stima lo spazio annuale per 1 milione di utenti che salvano 5 KB di dati al giorno.
