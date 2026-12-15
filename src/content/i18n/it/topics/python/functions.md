---
title: "Funzioni"
summary: 'Una funzione impacchetta un compito sotto un nome. Le dai input, ottieni un risultato e la riutilizzi quante volte vuoi.'
---

## Dai un nome a un compito e riutilizzalo

```python
def greet(name, greeting='Hello'):
    """Return a greeting."""
    return f'{greeting}, {name}!'

print(greet('Ana'))                      # Hello, Ana!
print(greet('Ana', greeting='Hi'))       # keyword argument

def total(*numbers, **options):          # any number of args
    result = sum(numbers)
    return round(result, options.get('digits', 2))

print(total(1, 2, 3.456, digits=1))      # 6.5

square = lambda n: n * n                 # small anonymous function
print(sorted(['bb', 'a', 'ccc'], key=len))   # ['a', 'bb', 'ccc']

def add_item(item, items=None):          # safe default
    items = items if items is not None else []
    items.append(item)
    return items
```

```figure
type: flow
caption: "Dentro una chiamata."
items:
  - label: "Argomenti"
    note: "I valori che passi."
    icon: user
  - label: "Corpo"
    note: "Passi indentati."
    icon: gear
  - label: "return"
    note: "Il risultato."
    icon: check
```

```figure
type: compare
caption: "Tipi di argomento."
columns:
  - title: "Posizionali e con nome"
    items:
      - "greet(\"Ana\", \"Hi\")"
      - "greet(\"Ana\", greeting=\"Hi\")"
      - "Valori predefiniti se omessi"
  - title: "*args e **kwargs"
    items:
      - "Qualsiasi numero di valori"
      - "Raccolti in una tupla o dict"
      - "Utili per strumenti flessibili"
```

## Errori comuni

- Un valore predefinito mutabile come `items=[]`. Usa `None`.
- Dimenticare `return`. Il risultato è `None`.
- Funzioni che fanno troppo. Un compito ciascuna.

## Provalo tu stesso

Scrivi `average(*numbers)` che restituisca la media, e restituisca `None` quando non vengono dati numeri.
