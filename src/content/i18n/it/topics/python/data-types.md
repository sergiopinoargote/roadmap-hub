---
title: "Tipi di dati"
summary: 'Numeri, testo e booleani sono i mattoni di base. Sapere come si comportano evita bug piccoli e strani.'
---

## Le basi, in azione

```python
print(7 / 2)        # 3.5  (true division)
print(7 // 2)       # 3    (floor division)
print(7 % 2)        # 1    (remainder)
print(2 ** 10)      # 1024 (power)

text = 'Hello, Python'
print(text.upper(), text[0], text[-1], text[0:5])   # slicing
print(text.split(', '))                             # ['Hello', 'Python']

print(bool(0), bool(''), bool([]), bool('a'))       # False False False True
print(int('42') + 1, str(42) + '!')                 # convert types
print(0.1 + 0.2 == 0.3)                             # False (float precision)
```

```figure
type: compare
caption: "Mutabile o immutabile?"
columns:
  - title: "Immutabile"
    items:
      - "int, float, str, tuple"
      - "Non cambia sul posto"
      - "Sicuro da condividere"
  - title: "Mutabile"
    items:
      - "list, dict, set"
      - "Cambia sul posto"
      - "Copia prima di cambiarne uno condiviso"
```

```figure
type: flow
caption: "Veridicità in un if."
items:
  - label: "Valore"
    note: "0, \"\", [], None, False"
    icon: box
  - label: "Falso"
    note: "Trattato come False."
    icon: warning
  - label: "Tutto il resto"
    note: "Vero."
    icon: check
```

- Usa `//` per la divisione intera.
- Le stringhe si possono tagliare: `text[1:4]`.
- Converti con `int()`, `float()`, `str()`.
- Usa `decimal.Decimal` per il denaro, non i float.

## Errori comuni

- Confrontare float con `==`.
- Sommare testo e numeri senza convertire.
- Pensare che `a = b` copi una lista. Aggiunge solo un altro nome.

## Provalo tu stesso

Scrivi una funzione che riceva un prezzo in centesimi (un int) e restituisca un testo come `"12.50"`.
