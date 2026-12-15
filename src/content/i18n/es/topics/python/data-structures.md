---
title: "Listas, diccionarios y conjuntos"
summary: 'Listas, tuplas, diccionarios y sets guardan muchos valores. Cada uno encaja en un trabajo distinto.'
---

## Cuatro formas de guardar muchos valores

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
caption: "¿Cuál usar?"
items:
  - label: "list"
    note: "Elementos ordenados que cambias."
    icon: box
  - label: "tuple"
    note: "Grupo fijo, como un punto."
    icon: lock
  - label: "dict"
    note: "Busca un valor por clave."
    icon: database
  - label: "set"
    note: "Elementos únicos, \"¿está?\" rápido."
    icon: check
```

```figure
type: compare
caption: "¿list o set para comprobar pertenencia?"
columns:
  - title: "list"
    items:
      - "`x in items` revisa uno por uno"
      - "Lento con muchos datos"
      - "Mantiene orden y duplicados"
  - title: "set"
    items:
      - "`x in items` es casi instantáneo"
      - "Rápido con muchos datos"
      - "Sin orden ni duplicados"
```

## Errores comunes

- Cambiar una lista mientras la recorres.
- Usar `d["key"]` y obtener `KeyError`. Usa `d.get("key")`.
- Usar una lista como valor por defecto de un argumento. Se comparte entre llamadas.

## Pruébalo tú mismo

Cuenta cuántas veces aparece cada palabra en una frase usando un diccionario.
