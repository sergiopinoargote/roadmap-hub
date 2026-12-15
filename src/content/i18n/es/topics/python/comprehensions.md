---
title: "Comprensiones"
summary: 'Una comprensión construye una lista, dict o set en una línea legible. Es la forma pythónica de transformar y filtrar datos.'
---

## Un bucle en una línea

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
caption: "Léela de izquierda a derecha."
items:
  - label: "[n * n"
    note: "Qué poner en el resultado."
    icon: code
  - label: "for n in range(5)"
    note: "De dónde vienen los valores."
    icon: box
  - label: "if n % 2 == 0]"
    note: "Filtro opcional."
    icon: gear
```

```figure
type: compare
caption: "¿Comprensión o bucle?"
columns:
  - title: "Comprensión"
    items:
      - "Una transformación simple"
      - "Corta y clara"
      - "Construye el resultado por ti"
  - title: "Bucle normal"
    items:
      - "Varios pasos o efectos secundarios"
      - "Más fácil de depurar"
      - "Mejor cuando se alarga"
```

## Errores comunes

- Anidar tres bucles en una comprensión. Usa un bucle normal.
- Usar una comprensión solo por efectos secundarios como `print`.
- Construir una lista enorme cuando bastaría un generador `( ... )`.

## Pruébalo tú mismo

A partir de una lista de palabras, construye un diccionario que asocie cada palabra de más de 3 letras con su longitud.
