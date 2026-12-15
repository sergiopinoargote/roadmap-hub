---
title: "Respuesta a incidentes"
summary: 'Un incidente es un evento de seguridad que te daña o podría dañarte. Un plan hecho antes de la crisis te permite actuar con calma en vez de adivinar.'
---

## Planifica antes de la crisis

```text
Incident response checklist (print it, keep it where you can find it)

0. PREPARE (before anything happens)
   - Who is on call? How do we reach them? Where is the runbook?
   - Do we have logs, backups and a way to rotate keys fast?

1. DETECT & TRIAGE
   - What is happening? Since when? How serious? Name an incident lead.

2. CONTAIN
   - Stop the bleeding: disable the account, revoke keys, isolate the server.
   - Keep evidence: snapshot disks, save logs. Do not wipe yet.

3. ERADICATE & RECOVER
   - Remove the cause (patch, close the hole), restore clean data from backup.
   - Rotate every secret that may have been exposed. Watch closely.

4. COMMUNICATE
   - Tell the team, customers and, if the law requires it, the authority.
   - Be factual and quick.

5. LEARN
   - Blameless post-mortem: timeline, root cause, 3 concrete fixes with owners.
```

```figure
type: flow
caption: "Fases."
items:
  - label: "Preparar"
    note: "Planifica y practica."
    icon: file
  - label: "Detectar"
    note: "Date cuenta."
    icon: warning
  - label: "Contener"
    note: "Frena la propagación."
    icon: lock
  - label: "Recuperar"
    note: "Limpia y restaura."
    icon: gear
  - label: "Aprender"
    note: "Post-mortem."
    icon: check
```

```figure
type: compare
caption: "Con y sin plan."
columns:
  - title: "Sin plan"
    items:
      - "Pánico y adivinanzas"
      - "Evidencia destruida"
      - "Mensajes lentos y confusos"
  - title: "Con plan"
    items:
      - "Roles claros"
      - "Evidencia conservada"
      - "Comunicación rápida y honesta"
```

## Errores comunes

- Borrar el servidor antes de guardar la evidencia.
- Ocultar el problema a los clientes más de lo que permite la ley.
- Saltarse el post-mortem, y que el mismo incidente se repita.

## Pruébalo tú mismo

Haz un simulacro de 30 minutos: "se encontró una API key filtrada en GitHub". Escribe los pasos que tomaría tu equipo.
