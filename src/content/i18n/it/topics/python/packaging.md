---
title: "Packaging e pubblicazione"
summary: 'Il packaging trasforma il tuo codice in qualcosa che altri possono installare con pip. pyproject.toml è l''unico file che lo descrive.'
---

## Da cartella a pacchetto installabile

```toml
# Project layout
my_tool/
├── pyproject.toml
├── README.md
├── src/
│   └── my_tool/
│       ├── __init__.py
│       └── cli.py
└── tests/

# pyproject.toml
[project]
name = "my-tool"
version = "0.1.0"
description = "Does one useful thing"
requires-python = ">=3.10"
dependencies = ["requests>=2.31"]

[project.scripts]
my-tool = "my_tool.cli:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

```figure
type: flow
caption: "Pubblicare un pacchetto."
items:
  - label: "pyproject.toml"
    note: "Descrive il progetto."
    icon: file
  - label: "Build"
    note: "Crea wheel e sdist."
    icon: gear
  - label: "Upload"
    note: "Su PyPI."
    icon: cloud
  - label: "pip install"
    note: "Chiunque può usarlo."
    icon: check
```

```figure
type: layers
caption: "Cosa va nel file."
items:
  - label: "[project]"
    note: "Nome, versione, dipendenze."
    icon: box
  - label: "[project.scripts]"
    note: "Punti di ingresso da riga di comando."
    icon: terminal
  - label: "[build-system]"
    note: "Quale strumento lo costruisce."
    icon: gear
```

Durante lo sviluppo, installa il tuo pacchetto in modalità editabile con `pip install -e .` così le modifiche si applicano subito.

## Errori comuni

- Dimenticare `__init__.py` o usare una cattiva struttura di cartelle.
- Lasciare le dipendenze fuori da `pyproject.toml`.
- Caricare segreti per errore. Controlla i file nella build.

## Provalo tu stesso

Trasforma un piccolo script in un pacchetto con un punto di ingresso da riga di comando e installalo con `pip install -e .`.
