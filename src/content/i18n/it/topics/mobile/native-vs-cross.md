---
title: "Nativo o multipiattaforma"
summary: 'Le app native usano gli strumenti propri di ciascuna piattaforma per il miglior risultato. Gli strumenti cross-platform condividono il codice tra entrambe. Scegli in base a competenze del team, esigenze e budget.'
---

## Non c'è una sola risposta giusta

```text
Decision guide

NATIVE (Kotlin + Swift)
  + best performance and newest platform features on day one
  + feels exactly like the platform
  - two codebases, two teams or double the work

CROSS-PLATFORM (React Native, Flutter, Kotlin Multiplatform)
  + one codebase for most screens and logic
  + faster to build and keep in sync
  - sometimes a gap for new OS features or heavy graphics
  - a layer between you and the platform to learn and debug

Ask:
  Team already knows JavaScript/React?   -> React Native
  Want one custom UI everywhere?         -> Flutter (Dart)
  Share logic only, native UI?           -> Kotlin Multiplatform
  Heavy camera, AR, games, system apps?  -> Native
  Small team, tight budget, content app? -> Cross-platform
```

```figure
type: compare
caption: "Nativo o cross-platform?"
columns:
  - title: "Nativo"
    items:
      - "Migliori prestazioni e funzioni più nuove"
      - "Aspetto perfetto per la piattaforma"
      - "Due codebase"
  - title: "Cross-platform"
    items:
      - "Una codebase per quasi tutto"
      - "Più veloce ed economico"
      - "Alcuni limiti con funzioni nuove o pesanti"
```

```figure
type: layers
caption: "Opzioni principali."
items:
  - label: "React Native"
    note: "JavaScript e React."
    icon: code
  - label: "Flutter"
    note: "Dart, motore di rendering proprio."
    icon: gear
  - label: "Kotlin Multiplatform"
    note: "Condividi la logica, UI nativa."
    icon: box
  - label: "Nativo"
    note: "Kotlin e Swift."
    icon: phone
```

## Errori comuni

- Scegliere uno strumento perché di moda e non perché il team lo sa usare.
- Aspettarsi che "scrivi una volta" significhi zero lavoro specifico per piattaforma.
- Andare nativo per una semplice app di contenuti raddoppiando il costo.

## Provalo tu stesso

Scrivi i cinque requisiti della tua idea di app e decidi quale opzione si adatta a ciascuno.
