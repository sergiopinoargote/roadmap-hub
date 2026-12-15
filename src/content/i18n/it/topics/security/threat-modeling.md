---
title: "Threat modeling"
summary: 'Il threat modeling è pensare a cosa può andare storto prima di costruire, per mettere difese dove contano di più.'
---

## Quattro domande

Cosa stiamo costruendo? Cosa può andare storto? Cosa faremo? Abbiamo fatto un buon lavoro? Falle in una riunione breve, con un disegno.

```text
Threat model for: "Users upload a profile photo"

1. What are we building?   Browser -> API -> storage bucket -> shown to other users
2. What can go wrong? (STRIDE)
   S Spoofing        someone uploads as another user
   T Tampering       file changed after upload
   R Repudiation     no record of who uploaded
   I Info disclosure private photos reachable by URL
   D Denial of svc   100 GB uploads fill the disk
   E Elevation       an uploaded file runs as code
3. What do we do?
   - check the session and the owner on every request
   - limit size and type, re-encode the image, random file names
   - store outside the web root, private bucket with signed URLs
   - log uploads with user id and time
4. Did it work? Test each defense.
```

```figure
type: layers
caption: "STRIDE: tipi di minacce."
items:
  - label: "Spoofing"
    note: "Fingersi qualcun altro."
    icon: user
  - label: "Manomissione"
    note: "Cambiare i dati."
    icon: warning
  - label: "Ripudio"
    note: "Negare un'azione."
    icon: file
  - label: "Divulgazione di informazioni"
    note: "Fughe di dati."
    icon: lock
  - label: "Negazione del servizio"
    note: "Renderlo non disponibile."
    icon: server
  - label: "Elevazione dei privilegi"
    note: "Ottenere diritti extra."
    icon: gear
```

```figure
type: flow
caption: "Il ciclo."
items:
  - label: "Disegna"
    note: "Flussi di dati e confini di fiducia."
    icon: box
  - label: "Trova minacce"
    note: "STRIDE per ogni parte."
    icon: warning
  - label: "Scegli difese"
    note: "Riduci i rischi maggiori."
    icon: lock
  - label: "Verifica"
    note: "Testa e rivedi."
    icon: check
```

## Errori comuni

- Farlo una volta e non aggiornarlo quando il progetto cambia.
- Elencare minacce senza decidere cosa fare.
- Cercare di correggere tutto invece di classificare i rischi.

## Provalo tu stesso

Disegna il flusso di login della tua app e trova una minaccia per ogni lettera di STRIDE.
