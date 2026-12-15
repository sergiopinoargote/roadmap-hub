---
title: "Liste, dizionari e set"
summary: 'Liste, tuple, dizionari e set contengono molti valori. Ognuno si adatta a un lavoro diverso.'
---

## Quattro modi per tenere molti valori

```python
fruits = ['apple', 'banana']          # list: ordered, changeable
fruits.append('cherry')
print(fruits[0], fruits[-1], len(fruits))

point = (3, 4)                         # tuple: ordered, fixed
x, y = point

user = {'name': 'Ana', 'age': 31}      # dict: key -> value
user['city'] = 'Lima'
print(user.get('email', 'unknown'))    # safe lookup with default

tags = {'py', 'web', 'py'}             # set: unique values
print(tags)                            # {'py', 'web'}
print('py' in tags)                    # fast membership test
```

```figure
type: layers
caption: "Quale usare?"
items:
  - label: "list"
    note: "Elementi ordinati che cambi."
    icon: box
  - label: "tuple"
    note: "Gruppo fisso, come un punto."
    icon: lock
  - label: "dict"
    note: "Cerca un valore per chiave."
    icon: database
  - label: "set"
    note: "Elementi unici, \"c'è?\" veloce."
    icon: check
```

```figure
type: compare
caption: "list o set per verificare l'appartenenza?"
columns:
  - title: "list"
    items:
      - "`x in items` controlla uno a uno"
      - "Lento con molti dati"
      - "Mantiene ordine e duplicati"
  - title: "set"
    items:
      - "`x in items` è quasi istantaneo"
      - "Veloce con molti dati"
      - "Senza ordine né duplicati"
```

## Errori comuni

- Cambiare una lista mentre la scorri.
- Usare `d["key"]` e ottenere `KeyError`. Usa `d.get("key")`.
- Usare una lista come valore predefinito di un argomento. Viene condivisa tra le chiamate.

## Provalo tu stesso

Conta quante volte compare ogni parola in una frase usando un dizionario.
