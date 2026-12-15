---
title: 'Graph and time-series databases'
summary: 'Graph databases are built for relationships (friends, routes). Time-series databases are built for values over time (metrics, sensors).'
resources:
  - type: docs
    title: 'Neo4j getting started'
    url: https://neo4j.com/docs/getting-started/
  - type: docs
    title: 'TimescaleDB'
    url: https://docs.timescale.com/
---

## Two specialist tools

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
caption: "Which one?"
columns:
  - title: "Graph"
    items:
      - "Nodes and connections"
      - "Follow links quickly"
      - "Social networks, recommendations, fraud"
  - title: "Time series"
    items:
      - "Value plus timestamp"
      - "Fast writes and time ranges"
      - "Metrics, IoT, finance"
```

```figure
type: flow
caption: "Graph question."
items:
  - label: "Ana"
    note: "Start node."
    icon: user
  - label: "Friends"
    note: "One hop."
    icon: user
  - label: "Friends of friends"
    note: "Two hops."
    icon: user
  - label: "Suggest"
    note: "Not yet friends."
    icon: check
```

Many time-series tools **downsample** old data: keep per-second detail for a week, per-hour for a year. This saves space.

## Common mistakes

- Adding a new database when a normal one with an index would do.
- Storing metrics in a normal table until it becomes huge.
- Keeping all raw time-series data forever.

## Try it yourself

Sketch a friend network on paper as nodes and lines, then write the question "friends of friends" in words.
