---
title: "Sintassi e variabili"
summary: 'Python si legge quasi come l''inglese. Le variabili sono nomi per valori, senza dichiarare il tipo, e l''indentazione mostra la struttura.'
---

## Nomi per i valori

Crei una variabile assegnandole un valore. Python decide il tipo per te. I blocchi di codice si indicano con l'**indentazione**, non con le graffe.

```python
name = 'Ana'          # text (str)
age = 31              # whole number (int)
height = 1.68         # decimal (float)
is_admin = False      # True or False (bool)
nothing = None        # no value

print(type(name))                 # <class 'str'>
print(f'{name} is {age} years old')   # f-string

a, b = 1, 2
a, b = b, a           # swap in one line
PI = 3.14159          # UPPERCASE name: a constant by convention
```

```figure
type: layers
caption: "Tipi di base."
items:
  - label: "str"
    note: "Testo."
    icon: file
  - label: "int, float"
    note: "Numeri."
    icon: gear
  - label: "bool"
    note: "True o False."
    icon: check
  - label: "None"
    note: "Nessun valore."
    icon: box
```

```figure
type: compare
caption: "Stile di Python."
columns:
  - title: "Python"
    items:
      - "L'indentazione segna i blocchi"
      - "Nomi in snake_case"
      - "Niente punto e virgola"
  - title: "Molti altri linguaggi"
    items:
      - "Le graffe segnano i blocchi"
      - "camelCase è comune"
      - "Il punto e virgola chiude le righe"
```

## Errori comuni

- Mescolare tabulazioni e spazi. Usa 4 spazi.
- Usare `=` quando intendi `==` in un confronto.
- Chiamare una variabile `list` o `str`, il che nasconde la funzione predefinita.

## Provalo tu stesso

Scrivi uno script che salvi il tuo nome e anno di nascita e stampi una frase con la tua età, usando una f-string.
