---
title: "Iteradores y generadores"
summary: 'Un generador da valores de uno en uno, solo cuando se piden. Ahorra memoria y puede describir secuencias infinitas.'
---

## Secuencias perezosas

Una función con `yield` no corre hasta el final. Se pausa en cada `yield` y continúa en la siguiente petición.

```python
def countdown(n):
    while n > 0:
        yield n          # pause here and give a value
        n -= 1

for x in countdown(3):
    print(x)             # 3 2 1

def read_lines(path):
    with open(path, encoding='utf-8') as f:
        for line in f:
            yield line.strip()       # one line in memory at a time

squares = (n * n for n in range(1_000_000))   # generator expression
print(next(squares), next(squares))           # 0 1
```

```figure
type: compare
caption: "¿Lista o generador?"
columns:
  - title: "Lista"
    items:
      - "Todos los valores se crean ya"
      - "Usa memoria para todos"
      - "Se puede reutilizar e indexar"
  - title: "Generador"
    items:
      - "Un valor a la vez"
      - "Usa casi nada de memoria"
      - "Solo se puede leer una vez"
```

```figure
type: flow
caption: "Leer un archivo grande."
items:
  - label: "Abre el archivo"
    note: "Aún no se carga nada."
    icon: file
  - label: "yield de una línea"
    note: "Una línea en memoria."
    icon: code
  - label: "Procésala"
    note: "Luego pide la siguiente."
    icon: gear
```

## Errores comunes

- Recorrer dos veces el mismo generador. La segunda vez está vacío.
- Convertirlo en lista con `list()` y perder la ventaja.
- Usar `return` con un valor cuando querías `yield`.

## Pruébalo tú mismo

Escribe un generador `fibonacci()` que nunca termine e imprime los diez primeros valores con `itertools.islice`.
