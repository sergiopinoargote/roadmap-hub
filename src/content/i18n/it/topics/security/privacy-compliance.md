---
title: "Privacy e conformità"
summary: 'Le leggi sulla privacy, come il GDPR dell''UE, fissano regole per i dati personali. Costruirle fin dall''inizio è più facile che correggere dopo. Questa è una panoramica tecnica, non una consulenza legale.'
---

## Rispetta la persona dietro i dati

```text
Privacy basics (GDPR in the EU; similar ideas in other laws)

PRINCIPLES
- Lawful basis    You need a valid reason to process personal data (consent, contract...).
- Minimization    Collect only what you need.
- Purpose limit   Use it only for the stated purpose.
- Retention       Delete it when no longer needed.
- Security        Protect it (encryption, access control, logs).
- Transparency    Tell people clearly what you do (privacy policy).

USER RIGHTS (you must be able to do these)
- Access the data   - Correct it   - Delete it   - Export it   - Object / withdraw consent

IN CODE
- Consent banner that really blocks non-essential trackers until accepted
- Endpoint to export a user's data, endpoint to delete an account and its data
- Do not put personal data in logs, URLs or analytics events
- Data processing agreements with vendors; know where data is stored
```

```figure
type: layers
caption: "Principi fondamentali."
items:
  - label: "Minimizzare"
    note: "Raccogli solo il necessario."
    icon: check
  - label: "Finalità"
    note: "Usalo per il motivo dichiarato."
    icon: file
  - label: "Conservazione"
    note: "Cancella in tempo."
    icon: gear
  - label: "Sicurezza"
    note: "Proteggi ciò che tieni."
    icon: lock
  - label: "Trasparenza"
    note: "Di' cosa fai."
    icon: globe
```

```figure
type: flow
caption: "Una richiesta di cancellazione."
items:
  - label: "L'utente chiede"
    note: "Dalle impostazioni o via email."
    icon: user
  - label: "Verifica l'identità"
    note: "Assicurati che sia lui."
    icon: lock
  - label: "Cancella ovunque"
    note: "DB, backup, fornitori."
    icon: database
  - label: "Conferma"
    note: "Entro il termine di legge."
    icon: check
```

## Errori comuni

- Raccogliere dati "per ogni evenienza".
- Un banner di consenso che carica i tracker prima che l'utente risponda.
- Tenere i dati per sempre, o non avere modo di cancellare un utente.

## Provalo tu stesso

Elenca ogni dato personale che la tua app salva e, per ciascuno, scrivi perché ti serve e per quanto tempo lo conservi.
