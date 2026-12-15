---
title: "Type hint"
summary: 'Le annotazioni di tipo descrivono cosa le tue funzioni si aspettano e restituiscono. Python le ignora, ma editor e strumenti le usano per trovare bug.'
---

## Note che gli strumenti possono leggere

```python
from dataclasses import dataclass

def greet(name: str, times: int = 1) -> str:
    return ('Hello, ' + name + '! ') * times

def first(items: list[int]) -> int | None:       # int or None
    return items[0] if items else None

prices: dict[str, float] = {'apple': 1.2}

@dataclass
class User:
    id: int
    name: str
    email: str | None = None

def load_user(data: dict[str, str]) -> User:
    return User(id=int(data['id']), name=data['name'])

# Types are hints: Python does not enforce them.
# A checker such as mypy or pyright finds mistakes before you run:
#   mypy app.py
greet(42)   # the checker warns: int is not str
```

```figure
type: flow
caption: "Le annotazioni al lavoro."
items:
  - label: "Scrivi le annotazioni"
    note: "name: str, -> int."
    icon: code
  - label: "Il verificatore le legge"
    note: "mypy o pyright."
    icon: gear
  - label: "Errore trovato"
    note: "Prima di eseguire."
    icon: warning
```

```figure
type: compare
caption: "Con tipi o senza?"
columns:
  - title: "Senza tipi"
    items:
      - "Chiaro solo leggendo il codice"
      - "I bug compaiono a runtime"
      - "Completamento automatico debole"
  - title: "Con tipi"
    items:
      - "L'intento è documentato"
      - "Molti bug trovati presto"
      - "Completamento automatico forte"
```

- Usa `X | None` per i valori opzionali.
- `list[int]`, `dict[str, int]` descrivono i contenitori.
- `dataclass` ti dà una classe tipizzata con poco codice.

## Errori comuni

- Pensare che le annotazioni vengano controllate quando il programma gira.
- Usare `Any` dappertutto, il che spegne il controllo.
- Fidarsi dei tipi per dati esterni. Validali con una libreria come pydantic.

## Provalo tu stesso

Aggiungi annotazioni di tipo a tre tue funzioni, esegui `mypy` e correggi ciò che segnala.
