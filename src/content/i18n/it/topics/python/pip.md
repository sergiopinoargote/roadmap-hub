---
title: "pip e pacchetti"
summary: 'pip scarica e installa pacchetti Python da PyPI. Fissa le versioni così il progetto si installa sempre allo stesso modo.'
---

## L'installatore di pacchetti di Python

```bash
pip install requests                 # latest version
pip install "requests>=2.31,<3"      # allowed range
pip install -r requirements.txt      # everything in a file
pip list                             # what is installed
pip show requests                    # details of one package
pip install --upgrade requests
pip uninstall requests

# requirements.txt
requests==2.32.3
rich>=13

# Always run pip through the same Python you use
python -m pip install requests
```

```figure
type: flow
caption: "Cosa fa pip."
items:
  - label: "pip install x"
    note: "Chiedi un pacchetto."
    icon: terminal
  - label: "PyPI"
    note: "Indice pubblico dei pacchetti."
    icon: cloud
  - label: "Download"
    note: "Con le sue dipendenze."
    icon: gear
  - label: "Installato"
    note: "Nel venv attivo."
    icon: check
```

```figure
type: compare
caption: "Versioni fisse o libere?"
columns:
  - title: "==2.32.3"
    items:
      - "Versione esatta"
      - "Stesso risultato per tutti"
      - "Il migliore per le app"
  - title: ">=2.31"
    items:
      - "Qualsiasi versione più nuova"
      - "Riceve correzioni, rischia sorprese"
      - "Comune per le librerie"
```

## Errori comuni

- Eseguire `pip` fuori da un venv e cambiare il Python di sistema.
- Installare un pacchetto di cui ricordi il nome solo a metà. Il typo-squatting esiste: controlla il nome.
- Non aggiornare mai e tenere problemi di sicurezza noti.

## Provalo tu stesso

Dentro un venv, installa `rich`, stampa una tabella colorata con essa e registrala in `requirements.txt`.
