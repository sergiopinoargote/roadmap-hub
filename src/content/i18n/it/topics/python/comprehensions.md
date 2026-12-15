---
title: "Comprehension"
summary: 'Una comprehension costruisce una lista, dict o set in una riga leggibile. È il modo pythonico di trasformare e filtrare dati.'
---

## Un ciclo in una riga

```python
squares = [n * n for n in range(5)]                 # [0, 1, 4, 9, 16]
evens   = [n for n in range(10) if n % 2 == 0]      # filter
names   = {u['id']: u['name'] for u in users}       # dict comprehension
unique  = {w.lower() for w in words}                # set comprehension
total   = sum(n * n for n in range(1000))           # generator: no list in memory

# Same thing as a loop
squares = []
for n in range(5):
    squares.append(n * n)
```

```figure
type: flow
caption: "Leggila da sinistra a destra."
items:
  - label: "[n * n"
    note: "Cosa mettere nel risultato."
    icon: code
  - label: "for n in range(5)"
    note: "Da dove vengono i valori."
    icon: box
  - label: "if n % 2 == 0]"
    note: "Filtro opzionale."
    icon: gear
```

```figure
type: compare
caption: "Comprehension o ciclo?"
columns:
  - title: "Comprehension"
    items:
      - "Una trasformazione semplice"
      - "Breve e chiara"
      - "Costruisce il risultato per te"
  - title: "Ciclo normale"
    items:
      - "Più passi o effetti collaterali"
      - "Più facile da debuggare"
      - "Meglio quando si allunga"
```

## Errori comuni

- Annidare tre cicli in una comprehension. Usa un ciclo normale.
- Usare una comprehension solo per effetti collaterali come `print`.
- Costruire una lista enorme quando basterebbe un generatore `( ... )`.

## Provalo tu stesso

Da una lista di parole, costruisci un dizionario che associ ogni parola più lunga di 3 lettere alla sua lunghezza.
