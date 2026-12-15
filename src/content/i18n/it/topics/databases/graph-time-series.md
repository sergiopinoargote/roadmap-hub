---
title: "Database a grafo e di serie temporali"
summary: 'I database a grafo sono fatti per le relazioni (amici, percorsi). Quelli a serie temporali per i valori nel tempo (metriche, sensori).'
---

## Due strumenti specialistici

```sql
// GRAPH (Neo4j / Cypher): who do my friends know?
MATCH (me:User {name: 'Ana'})-[:FRIEND]->(f)-[:FRIEND]->(fof)
WHERE NOT (me)-[:FRIEND]->(fof) AND fof <> me
RETURN fof.name, count(f) AS mutual
ORDER BY mutual DESC LIMIT 5;

-- TIME SERIES (TimescaleDB / SQL): average CPU per 5 minutes
SELECT time_bucket('5 minutes', ts) AS bucket, avg(cpu)
FROM metrics
WHERE host = 'web-1' AND ts > now() - interval '1 day'
GROUP BY bucket ORDER BY bucket;
```

```figure
type: compare
caption: "Quale usare?"
columns:
  - title: "Grafo"
    items:
      - "Nodi e connessioni"
      - "Segue i collegamenti in fretta"
      - "Social network, raccomandazioni, frodi"
  - title: "Serie temporali"
    items:
      - "Valore più timestamp"
      - "Scritture e intervalli di tempo veloci"
      - "Metriche, IoT, finanza"
```

```figure
type: flow
caption: "Domanda su un grafo."
items:
  - label: "Ana"
    note: "Nodo iniziale."
    icon: user
  - label: "Amici"
    note: "Un salto."
    icon: user
  - label: "Amici di amici"
    note: "Due salti."
    icon: user
  - label: "Suggerisci"
    note: "Non ancora amici."
    icon: check
```

Molti strumenti a serie temporali **riducono la risoluzione** dei dati vecchi: dettaglio al secondo per una settimana, all'ora per un anno. Risparmia spazio.

## Errori comuni

- Aggiungere un nuovo database quando uno normale con un indice basterebbe.
- Salvare metriche in una tabella normale finché diventa enorme.
- Tenere per sempre tutti i dati grezzi delle serie temporali.

## Provalo tu stesso

Disegna su carta una rete di amici con nodi e linee, poi scrivi a parole la domanda "amici di amici".
