---
title: "Control de flujo"
summary: 'if, for y while deciden qué se ejecuta y cuántas veces. Python usa sangría en lugar de llaves.'
---

## Decidir y repetir

```python
age = 20

if age >= 18:
    print('adult')
elif age >= 13:
    print('teen')
else:
    print('child')

for i in range(3):               # 0, 1, 2
    print(i)

for name in ['Ana', 'Luis']:
    print(name)

count = 0
while count < 3:
    count += 1
    if count == 2:
        continue                 # skip the rest of this round
    print(count)

for n in [1, 2, 3]:
    if n == 2:
        break                    # leave the loop
else:
    print('no break happened')   # runs only if the loop was not broken
```

```figure
type: flow
caption: "Cómo funciona un bucle."
items:
  - label: "Comprueba la condición"
    note: "¿Queda algo por hacer?"
    icon: gear
  - label: "Ejecuta el bloque"
    note: "Líneas con sangría."
    icon: code
  - label: "Repite"
    note: "Vuelve a la comprobación."
    icon: box
  - label: "Terminado"
    note: "Sigue adelante."
    icon: check
```

```figure
type: compare
caption: "¿for o while?"
columns:
  - title: "for"
    items:
      - "Recorre una colección conocida"
      - "O un rango de números"
      - "El más común"
  - title: "while"
    items:
      - "Repite hasta que cambie una condición"
      - "Número de vueltas desconocido"
      - "Cuidado con los bucles infinitos"
```

- `range(start, stop, step)` se detiene **antes** de `stop`.
- `enumerate(items)` da el índice y el valor juntos.
- `zip(a, b)` recorre dos listas a la vez.

## Errores comunes

- Un bucle `while` que nunca cambia su condición.
- Olvidar los dos puntos tras `if`, `for` o `while`.
- Usar `range(len(x))` cuando `for item in x` es más simple.

## Pruébalo tú mismo

Imprime los números del 1 al 30. En los múltiplos de 3 imprime "Fizz", de 5 "Buzz", y de ambos "FizzBuzz".
