---
title: "Anotaciones de tipos"
summary: 'Las anotaciones de tipo describen lo que tus funciones esperan y devuelven. Python las ignora, pero tu editor y tus herramientas las usan para encontrar errores.'
---

## Notas que las herramientas pueden leer

```python
from dataclasses import dataclass

def greet(name: str, times: int = 1) -> str:
    return ('Hello, ' + name + '! ') * times

def first(items: list[int]) -> int | None:       # int or None
    return items[0] if items else None

prices: dict[str, float] = {'apple': 1.2}

@dataclass
class User:
    id: int
    name: str
    email: str | None = None

def load_user(data: dict[str, str]) -> User:
    return User(id=int(data['id']), name=data['name'])

# Types are hints: Python does not enforce them.
# A checker such as mypy or pyright finds mistakes before you run:
#   mypy app.py
greet(42)   # the checker warns: int is not str
```

```figure
type: flow
caption: "Las anotaciones en acción."
items:
  - label: "Escribes anotaciones"
    note: "name: str, -> int."
    icon: code
  - label: "El verificador las lee"
    note: "mypy o pyright."
    icon: gear
  - label: "Error encontrado"
    note: "Antes de ejecutar."
    icon: warning
```

```figure
type: compare
caption: "¿Con tipos o sin tipos?"
columns:
  - title: "Sin tipos"
    items:
      - "Solo claro leyendo el código"
      - "Los errores aparecen al ejecutar"
      - "Autocompletado débil"
  - title: "Con tipos"
    items:
      - "La intención queda documentada"
      - "Muchos errores se hallan pronto"
      - "Autocompletado fuerte"
```

- Usa `X | None` para valores opcionales.
- `list[int]`, `dict[str, int]` describen contenedores.
- `dataclass` te da una clase con tipos y poco código.

## Errores comunes

- Pensar que las anotaciones se comprueban al ejecutar el programa.
- Usar `Any` en todas partes, lo que apaga la comprobación.
- Confiar en los tipos para datos de fuera. Valídalos con una librería como pydantic.

## Pruébalo tú mismo

Añade anotaciones de tipo a tres funciones tuyas, ejecuta `mypy` y arregla lo que informe.
