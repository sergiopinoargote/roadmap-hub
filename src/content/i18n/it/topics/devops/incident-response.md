---
title: "Risposta agli incidenti"
summary: 'Quando qualcosa si rompe, prima ripristina il servizio, poi cerca la causa. Ruoli chiari, comunicazione calma e un postmortem senza colpe migliorano il team dopo ogni incidente.'
---

## Mitiga per primo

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
  - label: "Rileva e classifica"
    note: "Severità, apri un canale."
    icon: warning
  - label: "Mitiga"
    note: "Rollback o flag spento."
    icon: gear
  - label: "Comunica"
    note: "Aggiorna la status page."
    icon: user
  - label: "Rivedi"
    note: "Postmortem senza colpe."
    icon: check
```

```figure
type: layers
caption: "Ruoli."
items:
  - label: "Incident commander"
    note: "Decide e coordina."
    icon: user
  - label: "Responsabile operations"
    note: "Indaga e risolve."
    icon: terminal
  - label: "Responsabile comunicazione"
    note: "Tiene informati tutti."
    icon: globe
  - label: "Scriba"
    note: "Scrive la cronologia."
    icon: file
```

## Errori comuni

- Fare debug per un'ora prima di annullare un rilascio sbagliato evidente.
- Fare molte modifiche insieme, così nessuno sa cosa ha funzionato.
- Un postmortem che incolpa una persona e non ha azioni con responsabile.

## Provalo tu stesso

Scrivi una checklist di una pagina per gli incidenti del tuo team, con severità, ruoli e le prime tre azioni.
