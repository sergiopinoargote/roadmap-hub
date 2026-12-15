---
title: "Scalabilità"
summary: 'La scalabilità è la capacità di gestire più utenti aggiungendo risorse, senza riscrivere tutto.'
---

## Più utenti, stessa velocità

Un singolo server ha dei limiti. Per crescere puoi renderlo più grande, o aggiungere più server e dividere il lavoro con un **load balancer**.

```text
Vertical scaling    a bigger server               simple, has a ceiling
Horizontal scaling  more servers behind a balancer  no ceiling, needs stateless apps

        +--> app 1 --+
user -> load balancer -+--> app 2 --+--> database (+ read replicas)
        +--> app 3 --+        |
                              +--> cache, queue
```

```figure
type: flow
caption: "Un percorso di richiesta scalabile."
items:
  - label: "Load balancer"
    note: "Distribuisce le richieste."
    icon: server
  - label: "Server dell'app"
    note: "Identici e senza stato."
    icon: gear
  - label: "Cache e coda"
    note: "Alleggeriscono il database."
    icon: box
  - label: "Database"
    note: "Repliche per le letture."
    icon: database
```

```figure
type: compare
caption: "Verticale o orizzontale?"
columns:
  - title: "Verticale"
    items:
      - "Macchina più grande"
      - "Facile, nessuna modifica al codice"
      - "Ha un limite e un singolo punto di guasto"
  - title: "Orizzontale"
    items:
      - "Più macchine"
      - "Quasi nessun limite"
      - "L'app deve essere senza stato"
```

Di solito il database è il primo collo di bottiglia. Aggiungi indici e una cache prima di aggiungere server.

## Errori comuni

- Ottimizzare per milioni di utenti prima di averne dieci.
- Salvare sessioni o file su un solo server dell'app. Spostali in un archivio condiviso.
- Tirare a indovinare. Misura prima il vero collo di bottiglia.

## Provalo tu stesso

Disegna come la tua app gestirebbe dieci volte più traffico. Segna la prima cosa che si romperebbe.
