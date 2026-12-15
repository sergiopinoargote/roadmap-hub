---
title: "Replicación y escalado"
summary: 'La replicación mantiene copias de tu base de datos en otros servidores. Da respaldo, mayor disponibilidad y más capacidad de lectura.'
---

## Mismos datos, más servidores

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
caption: "Primario y réplicas."
items:
  - label: "Escritura"
    note: "Va al primario."
    icon: database
  - label: "Copia"
    note: "Los cambios fluyen a las réplicas."
    icon: cloud
  - label: "Lectura"
    note: "La sirven las réplicas."
    icon: browser
  - label: "Failover"
    note: "Una réplica pasa a primaria."
    icon: warning
```

```figure
type: compare
caption: "¿Síncrona o asíncrona?"
columns:
  - title: "Asíncrona"
    items:
      - "Escrituras rápidas"
      - "La réplica puede retrasarse"
      - "Puede perder las últimas escrituras en una caída"
  - title: "Síncrona"
    items:
      - "La réplica confirma primero"
      - "Sin pérdida de datos"
      - "Escrituras más lentas"
```

La replicación **no** es un backup: un `DELETE` malo se copia al instante a todas las réplicas.

## Errores comunes

- Leer de una réplica justo tras escribir y obtener datos viejos.
- Pensar que las réplicas reemplazan los backups.
- No probar nunca el failover.

## Pruébalo tú mismo

Levanta un primario y una réplica con Docker y comprueba que una fila insertada en uno aparece en el otro.
