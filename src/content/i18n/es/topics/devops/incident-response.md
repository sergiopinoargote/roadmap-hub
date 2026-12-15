---
title: "Respuesta a incidentes"
summary: 'Cuando algo falla, primero restaura el servicio y luego busca la causa. Roles claros, comunicación tranquila y un postmortem sin culpas mejoran al equipo tras cada incidente.'
---

## Mitiga primero

```text
Incident response: restore service first, understand later

Severity: SEV1 (outage, data loss) | SEV2 (major feature broken) | SEV3 (minor, workaround exists)

Roles
Incident Commander (IC)  runs the response, decides, does NOT debug
Operations lead          investigates and fixes
Communications lead      updates the status page, support, stakeholders
Scribe                   keeps a timeline in the incident channel

Steps
1. DETECT     alert or user report
2. TRIAGE     severity? open an incident channel (#inc-2026-02-14-checkout), name the IC
3. MITIGATE   stop the bleeding FIRST: rollback, feature flag off, scale up, fail over, block bad traffic
4. COMMUNICATE  status page now and every 30 min: what is affected, what we are doing, next update time
5. RESOLVE    confirm with metrics that users are OK
6. REVIEW     blameless postmortem within a few days

Quick questions: What changed recently (deploy, config, traffic)? What do the dashboards show? Can we roll back?
Do not: investigate for an hour before rolling back, make several changes at once, work alone in silence.

Postmortem template
- Summary and impact (who, how long, how many)
- Timeline (UTC): detection, key actions, resolution
- Root causes and contributing factors (the system, not a person)
- What went well / badly / luck
- Action items: owner, due date, priority (e.g. add alert, add test, fix runbook)

Measure: time to detect (MTTD), time to restore (MTTR). Practice with game days.
```

```figure
type: flow
caption: "Un incidente."
items:
  - label: "Detecta y clasifica"
    note: "Severidad, abre un canal."
    icon: warning
  - label: "Mitiga"
    note: "Rollback o flag apagado."
    icon: gear
  - label: "Comunica"
    note: "Actualiza la página de estado."
    icon: user
  - label: "Revisa"
    note: "Postmortem sin culpas."
    icon: check
```

```figure
type: layers
caption: "Roles."
items:
  - label: "Comandante del incidente"
    note: "Decide y coordina."
    icon: user
  - label: "Responsable de operaciones"
    note: "Investiga y arregla."
    icon: terminal
  - label: "Responsable de comunicación"
    note: "Mantiene informados a todos."
    icon: globe
  - label: "Escriba"
    note: "Anota la cronología."
    icon: file
```

## Errores comunes

- Depurar una hora antes de revertir un lanzamiento malo evidente.
- Hacer muchos cambios a la vez, y nadie sabe qué funcionó.
- Un postmortem que culpa a una persona y no tiene acciones con responsable.

## Pruébalo tú mismo

Escribe una lista de una página para incidentes de tu equipo, con severidades, roles y las tres primeras acciones.
