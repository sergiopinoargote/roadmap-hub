---
title: "Tipos de datos"
summary: 'Números, texto y booleanos son los bloques básicos. Saber cómo se comportan evita errores pequeños y raros.'
---

## Lo básico, en acción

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
caption: "¿Mutable o inmutable?"
columns:
  - title: "Inmutable"
    items:
      - "int, float, str, tuple"
      - "No cambia en su sitio"
      - "Seguro de compartir"
  - title: "Mutable"
    items:
      - "list, dict, set"
      - "Cambia en su sitio"
      - "Copia antes de cambiar uno compartido"
```

```figure
type: flow
caption: "Veracidad en un if."
items:
  - label: "Valor"
    note: "0, \"\", [], None, False"
    icon: box
  - label: "Falso"
    note: "Se trata como False."
    icon: warning
  - label: "Todo lo demás"
    note: "Verdadero."
    icon: check
```

- Usa `//` para la división entera.
- Los strings se pueden cortar: `text[1:4]`.
- Convierte con `int()`, `float()`, `str()`.
- Usa `decimal.Decimal` para dinero, no floats.

## Errores comunes

- Comparar floats con `==`.
- Sumar texto y números sin convertir.
- Pensar que `a = b` copia una lista. Solo añade otro nombre.

## Pruébalo tú mismo

Escribe una función que reciba un precio en céntimos (un int) y devuelva texto como `"12.50"`.
