---
title: "Iteratori e generatori"
summary: 'Un generatore dà i valori uno alla volta, solo quando richiesti. Risparmia memoria e può descrivere sequenze infinite.'
---

## Sequenze pigre

Una funzione con `yield` non arriva fino in fondo. Si ferma a ogni `yield` e prosegue alla richiesta successiva.

```python
def countdown(n):
    while n > 0:
        yield n          # pause here and give a value
        n -= 1

for x in countdown(3):
    print(x)             # 3 2 1

def read_lines(path):
    with open(path, encoding='utf-8') as f:
        for line in f:
            yield line.strip()       # one line in memory at a time

squares = (n * n for n in range(1_000_000))   # generator expression
print(next(squares), next(squares))           # 0 1
```

```figure
type: compare
caption: "Lista o generatore?"
columns:
  - title: "Lista"
    items:
      - "Tutti i valori costruiti subito"
      - "Usa memoria per tutti"
      - "Si può riutilizzare e indicizzare"
  - title: "Generatore"
    items:
      - "Un valore alla volta"
      - "Usa quasi nessuna memoria"
      - "Si può leggere una sola volta"
```

```figure
type: flow
caption: "Leggere un file grande."
items:
  - label: "Apre il file"
    note: "Ancora nulla è caricato."
    icon: file
  - label: "yield di una riga"
    note: "Una riga in memoria."
    icon: code
  - label: "La elabori"
    note: "Poi chiedi la prossima."
    icon: gear
```

## Errori comuni

- Scorrere due volte lo stesso generatore. La seconda volta è vuoto.
- Trasformarlo in lista con `list()` e perdere il vantaggio.
- Usare `return` con un valore quando intendevi `yield`.

## Provalo tu stesso

Scrivi un generatore `fibonacci()` che non finisca mai e stampa i primi dieci valori con `itertools.islice`.
