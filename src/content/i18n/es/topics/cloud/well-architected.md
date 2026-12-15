---
title: "Diseño bien arquitecturado"
summary: 'Un marco well-architected te da seis pilares para revisar un diseño cloud: operaciones, seguridad, fiabilidad, rendimiento, costo y sostenibilidad.'
---

## Una lista de revisión de buen diseño

```text
Well-Architected Framework: six pillars to review any cloud design (AWS; Azure and Google have similar ones)

1. Operational excellence  automate, small reversible changes, learn from incidents, runbooks
2. Security                identity, encryption, network isolation, detect and respond
3. Reliability             recover automatically, scale, test failure, backups, multi-zone
4. Performance efficiency  right resource type and size, measure, use caching and CDN
5. Cost optimization       pay for what you need, tag, right-size, commitments, delete waste
6. Sustainability          fewer idle resources, efficient regions, managed services

How to use it: for each pillar ask questions of your system
- Reliability:  What happens if one zone fails? When did we last restore a backup?
- Security:     Who can reach the database? Are secrets rotated? Is everything logged?
- Cost:         Which team owns this bill? Is anything idle?
- Performance:  Where is the bottleneck? Do we measure p95 latency?
- Operations:   Can we deploy and roll back without fear? Are alerts actionable?

Review process: workshop -> list risks (high / medium / low) -> pick top 3 fixes -> schedule -> repeat each
quarter or before a big launch. Tools: provider review tool, Trusted Advisor / Advisor, config checkers.
Pillars pull against each other (more reliability costs more): record the trade-offs you accept.
```

```figure
type: layers
caption: "Seis pilares."
items:
  - label: "Excelencia operativa"
    note: "Automatiza y aprende."
    icon: gear
  - label: "Seguridad"
    note: "Protege datos y acceso."
    icon: lock
  - label: "Fiabilidad"
    note: "Recupera y escala."
    icon: check
  - label: "Rendimiento"
    note: "Tamaño adecuado, mide."
    icon: server
  - label: "Costo y sostenibilidad"
    note: "Paga lo que necesitas."
    icon: database
```

```figure
type: flow
caption: "Una revisión."
items:
  - label: "Haz las preguntas"
    note: "Por pilar."
    icon: file
  - label: "Lista los riesgos"
    note: "Altos, medios, bajos."
    icon: warning
  - label: "Arregla los tres principales"
    note: "Prográmalos."
    icon: gear
  - label: "Repite"
    note: "Cada trimestre."
    icon: check
```

## Errores comunes

- Revisar solo una vez y no volver a hacerlo.
- Centrarse en un pilar, como el costo, e ignorar los demás.
- Listar riesgos sin responsables ni fechas.

## Pruébalo tú mismo

Responde dos preguntas de cada pilar para una app que conozcas y encuentra tus tres mayores riesgos.
