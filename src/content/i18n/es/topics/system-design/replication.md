---
title: "Replicación"
summary: 'La replicación mantiene copias de tus datos en varios servidores. Mejora la disponibilidad y la velocidad de lectura, pero las copias pueden ir por detrás del líder.'
---

## Copias para seguridad y velocidad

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
caption: "Líder y seguidores."
items:
  - label: "Escrituras"
    note: "Van al líder."
    icon: user
  - label: "Líder"
    note: "Fuente de verdad."
    icon: database
  - label: "Replicación"
    note: "Los cambios se copian."
    icon: cloud
  - label: "Seguidores"
    note: "Atienden lecturas, pueden tomar el relevo."
    icon: server
```

```figure
type: compare
caption: "¿Síncrona o asíncrona?"
columns:
  - title: "Síncrona"
    items:
      - "La réplica confirma antes del éxito"
      - "Sin pérdida de datos"
      - "Escrituras más lentas"
  - title: "Asíncrona"
    items:
      - "Escrituras rápidas"
      - "Las réplicas pueden ir atrasadas"
      - "Se pueden perder las últimas escrituras en un fallo"
```

## Errores comunes

- Leer de una réplica justo tras escribir y ver datos viejos.
- Creer que la replicación sustituye las copias de seguridad.
- No probar el failover hasta un fallo real.

## Pruébalo tú mismo

Monta un primario PostgreSQL y una réplica con Docker, escribe en uno y lee en el otro.
