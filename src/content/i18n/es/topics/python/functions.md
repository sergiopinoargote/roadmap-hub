---
title: "Funciones"
summary: 'Una función empaqueta una tarea bajo un nombre. Le das entradas, obtienes un resultado y la reutilizas cuantas veces quieras.'
---

## Pon nombre a una tarea y reutilízala

```python
def greet(name, greeting='Hello'):
    """Return a greeting."""
    return f'{greeting}, {name}!'

print(greet('Ana'))                      # Hello, Ana!
print(greet('Ana', greeting='Hi'))       # keyword argument

def total(*numbers, **options):          # any number of args
    result = sum(numbers)
    return round(result, options.get('digits', 2))

print(total(1, 2, 3.456, digits=1))      # 6.5

square = lambda n: n * n                 # small anonymous function
print(sorted(['bb', 'a', 'ccc'], key=len))   # ['a', 'bb', 'ccc']

def add_item(item, items=None):          # safe default
    items = items if items is not None else []
    items.append(item)
    return items
```

```figure
type: flow
caption: "Dentro de una llamada."
items:
  - label: "Argumentos"
    note: "Los valores que pasas."
    icon: user
  - label: "Cuerpo"
    note: "Pasos con sangría."
    icon: gear
  - label: "return"
    note: "El resultado."
    icon: check
```

```figure
type: compare
caption: "Tipos de argumento."
columns:
  - title: "Posicionales y con nombre"
    items:
      - "greet(\"Ana\", \"Hi\")"
      - "greet(\"Ana\", greeting=\"Hi\")"
      - "Valores por defecto si se omiten"
  - title: "*args y **kwargs"
    items:
      - "Cualquier cantidad de valores"
      - "Se recogen en una tupla o dict"
      - "Buenos para herramientas flexibles"
```

## Errores comunes

- Un valor por defecto mutable como `items=[]`. Usa `None`.
- Olvidar `return`. El resultado es `None`.
- Funciones que hacen demasiado. Un trabajo cada una.

## Pruébalo tú mismo

Escribe `average(*numbers)` que devuelva la media, y devuelva `None` cuando no se den números.
