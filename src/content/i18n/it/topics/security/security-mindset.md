---
title: "La mentalità della sicurezza"
summary: 'La sicurezza inizia da un modo di pensare: per ogni funzione, chiediti come qualcuno potrebbe abusarne. La maggior parte degli attacchi usa errori semplici, non magia.'
---

## Pensa come l'attaccante, costruisci come il difensore

```text
Security mindset: ask "how could this be abused?" at every step

Feature: "Download my invoice at /invoices/1042"
Normal thinking : works for me, ship it.
Attacker thinking: what if I change 1042 to 1043? (someone else's invoice)
                   what if I send -1, a huge number, or text?
                   what if I call it 10,000 times per minute?
                   what if I am not logged in?

Habits
- Never trust input (forms, headers, cookies, files, URLs, even your own mobile app).
- Check permissions on the SERVER, every time.
- Give the least access that works.
- Fail closed: if unsure, deny.
- Assume one layer will fail; add another.
```

```figure
type: layers
caption: "Principi fondamentali."
items:
  - label: "Minimo privilegio"
    note: "Solo l'accesso necessario."
    icon: lock
  - label: "Difesa in profondità"
    note: "Molti livelli, non un solo muro."
    icon: box
  - label: "Fallire chiuso"
    note: "Nel dubbio, negare."
    icon: warning
  - label: "Mai fidarsi dell'input"
    note: "Valida sul server."
    icon: check
```

```figure
type: compare
caption: "Due modi di guardare una funzione."
columns:
  - title: "Solo costruttore"
    items:
      - "Funziona?"
      - "Prova il percorso felice"
      - "Le falle restano nascoste"
  - title: "Costruttore e attaccante"
    items:
      - "Se ne può abusare?"
      - "Prova input errati e ruoli"
      - "Le falle si trovano presto"
```

## Errori comuni

- Nascondere un pulsante e chiamarla protezione. L'URL funziona ancora.
- "Nessuno lo troverà" non è sicurezza.
- Aggiungere la sicurezza alla fine invece che dall'inizio.

## Provalo tu stesso

Scegli una funzione della tua app e scrivi cinque modi di abusarne, poi una difesa per ciascuno.
