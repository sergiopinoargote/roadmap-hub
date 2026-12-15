---
title: "Replicazione e scalabilità"
summary: 'La replicazione mantiene copie del tuo database su altri server. Dà backup, maggiore disponibilità e più capacità di lettura.'
---

## Stessi dati, più server

```javascript
# Postgres streaming replication (idea)
# primary (writes)  --->  replica 1 (reads)
#                   --->  replica 2 (reads)

# App: send writes to the primary, reads to a replica
const writeDb = new Pool({ host: 'db-primary' });
const readDb  = new Pool({ host: 'db-replica' });

await writeDb.query('INSERT INTO posts (title) VALUES ($1)', ['Hello']);
const { rows } = await readDb.query('SELECT * FROM posts ORDER BY id DESC LIMIT 10');
// Careful: the replica may be a few ms behind (replication lag).
// Right after a write, read from the primary if the user must see it.
```

```figure
type: flow
caption: "Primario e repliche."
items:
  - label: "Scrittura"
    note: "Va al primario."
    icon: database
  - label: "Copia"
    note: "Le modifiche fluiscono alle repliche."
    icon: cloud
  - label: "Lettura"
    note: "Servita dalle repliche."
    icon: browser
  - label: "Failover"
    note: "Una replica diventa primaria."
    icon: warning
```

```figure
type: compare
caption: "Sincrona o asincrona?"
columns:
  - title: "Asincrona"
    items:
      - "Scritture veloci"
      - "La replica può essere in ritardo"
      - "Può perdere le ultime scritture in un crash"
  - title: "Sincrona"
    items:
      - "La replica conferma prima"
      - "Nessuna perdita di dati"
      - "Scritture più lente"
```

La replicazione **non** è un backup: un `DELETE` sbagliato viene copiato subito su tutte le repliche.

## Errori comuni

- Leggere da una replica subito dopo una scrittura e ottenere dati vecchi.
- Pensare che le repliche sostituiscano i backup.
- Non testare mai il failover.

## Provalo tu stesso

Avvia un primario e una replica con Docker e verifica che una riga inserita in uno compaia nell'altro.
