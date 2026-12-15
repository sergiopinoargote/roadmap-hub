---
title: "Risposta agli incidenti"
summary: 'Un incidente è un evento di sicurezza che ti danneggia o potrebbe danneggiarti. Un piano fatto prima della crisi ti permette di agire con calma invece di tirare a indovinare.'
---

## Pianifica prima della crisi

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
caption: "Fasi."
items:
  - label: "Preparare"
    note: "Pianifica e fai pratica."
    icon: file
  - label: "Rilevare"
    note: "Accorgersene."
    icon: warning
  - label: "Contenere"
    note: "Ferma la diffusione."
    icon: lock
  - label: "Ripristinare"
    note: "Pulisci e ripristina."
    icon: gear
  - label: "Imparare"
    note: "Post-mortem."
    icon: check
```

```figure
type: compare
caption: "Con e senza piano."
columns:
  - title: "Senza piano"
    items:
      - "Panico e supposizioni"
      - "Prove distrutte"
      - "Messaggi lenti e confusi"
  - title: "Con piano"
    items:
      - "Ruoli chiari"
      - "Prove conservate"
      - "Comunicazione rapida e onesta"
```

## Errori comuni

- Cancellare il server prima di salvare le prove.
- Nascondere il problema ai clienti più di quanto la legge consenta.
- Saltare il post-mortem, così lo stesso incidente si ripete.

## Provalo tu stesso

Fai un'esercitazione di 30 minuti: "è stata trovata una API key trapelata su GitHub". Scrivi i passi che farebbe il tuo team.
