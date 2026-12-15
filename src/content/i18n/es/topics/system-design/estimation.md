---
title: "Estimaciones rápidas"
summary: 'La estimación usa números aproximados para hallar la escala de un sistema: peticiones por segundo, almacenamiento y ancho de banda. Te dice qué diseño es realista.'
---

## Números redondos, grandes decisiones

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
caption: "El método."
items:
  - label: "Usuarios"
    note: "Cuántos y qué tan activos."
    icon: user
  - label: "Por segundo"
    note: "Divide por 100.000."
    icon: gear
  - label: "Tamaño"
    note: "Almacenamiento y ancho de banda."
    icon: database
  - label: "Decide"
    note: "¿Un servidor o muchos?"
    icon: check
```

```figure
type: layers
caption: "Qué estimar."
items:
  - label: "Peticiones por segundo"
    note: "Lecturas y escrituras."
    icon: cloud
  - label: "Almacenamiento"
    note: "Por día y por año."
    icon: database
  - label: "Ancho de banda"
    note: "Datos que entran y salen."
    icon: globe
  - label: "Pico"
    note: "Suele ser de 2 a 3 veces el promedio."
    icon: warning
```

## Errores comunes

- Olvidar que el pico de tráfico supera el promedio.
- Mezclar bits y bytes, o MB y GB.
- Buscar números exactos en vez del orden de magnitud.

## Pruébalo tú mismo

Estima el almacenamiento anual de 1 millón de usuarios que guardan 5 KB de datos al día.
