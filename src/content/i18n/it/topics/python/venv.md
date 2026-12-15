---
title: "Ambienti virtuali"
summary: 'Un ambiente virtuale è una cartella privata di pacchetti per un progetto, così i progetti non si scontrano mai tra loro.'
---

## Un progetto, una cassetta degli attrezzi

Il progetto A ha bisogno di `requests 2.28`, il B di `2.32`. Installare entrambi globalmente ne rompe uno. Un **venv** dà a ogni progetto la sua copia.

```bash
python3 -m venv .venv              # create an isolated environment
source .venv/bin/activate          # Windows: .venv\Scripts\activate
which python                       # now points inside .venv

pip install requests
pip freeze > requirements.txt      # record exact versions
deactivate                         # leave the environment

# Later, on another computer:
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

```figure
type: flow
caption: "Usare un venv."
items:
  - label: "Crea"
    note: "python3 -m venv .venv"
    icon: terminal
  - label: "Attiva"
    note: "La tua shell ora lo usa."
    icon: gear
  - label: "Installa"
    note: "I pacchetti vanno dentro."
    icon: cloud
  - label: "Congela"
    note: "Salva l'elenco."
    icon: file
```

```figure
type: compare
caption: "Globale o venv?"
columns:
  - title: "Installazione globale"
    items:
      - "Un insieme condiviso"
      - "Le versioni si scontrano"
      - "Python di sistema disordinato"
  - title: "Un venv per progetto"
    items:
      - "Insiemi isolati"
      - "Riproducibile"
      - "Il sistema resta pulito"
```

## Errori comuni

- Installare pacchetti senza attivare il venv.
- Committare `.venv` in Git. Aggiungilo a `.gitignore`.
- Dimenticare di aggiornare `requirements.txt`.

## Provalo tu stesso

Crea un venv, installa `requests`, scrivi uno script che lo usi e congela i requisiti.
