---
title: "Linee guida di design delle piattaforme"
summary: 'Le Human Interface Guidelines di Apple e il Material Design di Google descrivono come le app dovrebbero apparire e comportarsi. Seguirle rende la tua app familiare e facile.'
---

## Il familiare batte l'ingegnoso

```text
Platform design: follow the habits users already know

                    iOS (Human Interface Guidelines)      Android (Material Design)
Navigation          Tab bar at the bottom, back swipe      Bottom bar or rail, system Back
Titles              Large title, centered or left          Top app bar
Primary action      Button in nav bar or in content        Floating action button (FAB)
Alerts              Centered alert, action sheets          Dialogs, snackbars
Typography          San Francisco                          Roboto / system font
Icons               SF Symbols                             Material Symbols
Touch target        at least 44 x 44 pt                    at least 48 x 48 dp
Safe areas          Notch and Home indicator               Status and gesture bars

Basics for both
- One clear main action per screen
- Respect Dark Mode and system text size
- Use system components first, custom ones only when needed
- Give feedback for every tap (pressed state, progress, success/error)
```

```figure
type: compare
caption: "HIG o Material?"
columns:
  - title: "Apple HIG"
    items:
      - "Tab bar, gesto indietro"
      - "San Francisco, SF Symbols"
      - "Aree di tocco da 44 pt"
  - title: "Material Design"
    items:
      - "Barra superiore, FAB, Indietro di sistema"
      - "Roboto, Material Symbols"
      - "Aree di tocco da 48 dp"
```

```figure
type: layers
caption: "Basi comuni."
items:
  - label: "Gerarchia chiara"
    note: "Un'azione principale per schermata."
    icon: check
  - label: "Dimensione di tocco"
    note: "Abbastanza grande da colpire."
    icon: phone
  - label: "Modalità scura e dimensione del testo"
    note: "Rispetta le impostazioni di sistema."
    icon: gear
  - label: "Feedback"
    note: "Mostra ogni risposta."
    icon: warning
```

## Errori comuni

- Copiare l'aspetto iOS su Android o viceversa senza adattare.
- Aree di tocco minuscole e basso contrasto.
- Controlli personalizzati che ignorano le convenzioni di sistema.

## Provalo tu stesso

Fai uno screenshot della stessa app su iOS e Android ed elenca tre differenze di navigazione e controlli.
