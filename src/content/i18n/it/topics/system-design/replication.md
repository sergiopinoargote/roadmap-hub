---
title: "Replicazione"
summary: 'La replica conserva copie dei dati su più server. Migliora disponibilità e velocità di lettura, ma le copie possono restare indietro rispetto al leader.'
---

## Copie per sicurezza e velocità

```javascript
Replication: keep copies of the data on several servers

Leader (primary)  --writes-->  Followers (replicas) copy every change
      |                            |         |
   all writes               read queries spread across replicas

Synchronous:   leader waits for a replica to confirm  -> safe, slower
Asynchronous:  leader answers at once, replicas catch up -> fast, may lose last writes on crash

// Read-write split (pseudo-code)
const writeDb = connect(process.env.PRIMARY_URL);
const readDb  = connect(process.env.REPLICA_URL);
await writeDb.query('INSERT INTO orders ...');
const orders = await readDb.query('SELECT * FROM orders WHERE user_id = $1', [id]);

// Replication lag: right after a write, a replica may not have it yet
// Fix: read your own recent writes from the leader

Failover: if the leader dies, promote a follower to leader (automatically, with monitoring).
Benefits: availability, read scale, backups without load. Not a backup by itself:
a bad DELETE is replicated too.
```

```figure
type: flow
caption: "Leader e follower."
items:
  - label: "Scritture"
    note: "Vanno al leader."
    icon: user
  - label: "Leader"
    note: "Fonte di verità."
    icon: database
  - label: "Replica"
    note: "Le modifiche vengono copiate."
    icon: cloud
  - label: "Follower"
    note: "Servono letture, possono subentrare."
    icon: server
```

```figure
type: compare
caption: "Sincrona o asincrona?"
columns:
  - title: "Sincrona"
    items:
      - "La replica conferma prima del successo"
      - "Nessuna perdita di dati"
      - "Scritture più lente"
  - title: "Asincrona"
    items:
      - "Scritture veloci"
      - "Le repliche possono restare indietro"
      - "Le ultime scritture si possono perdere in un guasto"
```

## Errori comuni

- Leggere da una replica subito dopo una scrittura e vedere dati vecchi.
- Pensare che la replica sostituisca i backup.
- Non testare il failover finché non c'è un guasto reale.

## Provalo tu stesso

Configura un primario PostgreSQL e una replica con Docker, scrivi su uno e leggi dall'altra.
