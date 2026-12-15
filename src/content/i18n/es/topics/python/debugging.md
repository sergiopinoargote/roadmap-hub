---
title: "Depuración"
summary: 'Depurar es encontrar por qué el código no hace lo que esperas. Lee el error, mira los valores reales y cambia una cosa a la vez.'
---

## Un método tranquilo

No adivines. El mensaje de error y los valores reales suelen señalar la causa.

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
caption: "Un ciclo de depuración."
items:
  - label: "Reproduce"
    note: "Haz que falle siempre."
    icon: warning
  - label: "Lee el error"
    note: "Primero la última línea."
    icon: file
  - label: "Inspecciona valores"
    note: "print o breakpoint()."
    icon: gear
  - label: "Arregla y prueba"
    note: "Un cambio a la vez."
    icon: check
```

```figure
type: compare
caption: "¿print o depurador?"
columns:
  - title: "print / logging"
    items:
      - "Rápido para un caso simple"
      - "Muestra lo ocurrido en el tiempo"
      - "Quita el ruido después"
  - title: "breakpoint() / pdb"
    items:
      - "Pausa y mira alrededor"
      - "Avanza línea a línea"
      - "Lo mejor para lógica difícil"
```

## Errores comunes

- Cambiar muchas cosas a la vez.
- No leer el traceback. La última línea te dice el tipo de error.
- Dejar prints de depuración o `breakpoint()` en el código terminado.

## Pruébalo tú mismo

Toma una función con un error, añade un `breakpoint()`, avanza paso a paso y encuentra la línea donde un valor deja de ser el esperado.
