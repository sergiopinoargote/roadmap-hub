---
title: "Debug"
summary: 'Debuggare è trovare perché il codice non fa ciò che ti aspetti. Leggi l''errore, guarda i valori reali e cambia una cosa alla volta.'
---

## Un metodo calmo

Non tirare a indovinare. Il messaggio di errore e i valori reali di solito indicano la causa.

```python
# 1. Read the traceback from the bottom up
# Traceback (most recent call last):
#   File "app.py", line 12, in <module>
#     total = add(1, '2')
#   File "app.py", line 5, in add
#     return a + b
# TypeError: unsupported operand type(s) for +: 'int' and 'str'

# 2. Look at values
print(f'{a=} {b=}')            # prints a=1 b='2'

# 3. Stop and inspect
breakpoint()                   # opens pdb at this line
# n = next line, s = step in, c = continue, p x = print x, q = quit

# 4. Use logging instead of many prints
import logging
logging.basicConfig(level=logging.DEBUG)
logging.debug('user=%s', user)
```

```figure
type: flow
caption: "Un ciclo di debug."
items:
  - label: "Riproduci"
    note: "Fallo fallire ogni volta."
    icon: warning
  - label: "Leggi l'errore"
    note: "Prima l'ultima riga."
    icon: file
  - label: "Ispeziona i valori"
    note: "print o breakpoint()."
    icon: gear
  - label: "Correggi e prova"
    note: "Una modifica alla volta."
    icon: check
```

```figure
type: compare
caption: "print o debugger?"
columns:
  - title: "print / logging"
    items:
      - "Veloce per un caso semplice"
      - "Mostra cosa è successo nel tempo"
      - "Togli il rumore dopo"
  - title: "breakpoint() / pdb"
    items:
      - "Ferma e guarda intorno"
      - "Avanza riga per riga"
      - "Il migliore per logica complicata"
```

## Errori comuni

- Cambiare molte cose insieme.
- Non leggere il traceback. L'ultima riga ti dice il tipo di errore.
- Lasciare print di debug o `breakpoint()` nel codice finito.

## Provalo tu stesso

Prendi una funzione con un bug, aggiungi un `breakpoint()`, avanza passo passo e trova la riga in cui un valore smette di essere quello atteso.
