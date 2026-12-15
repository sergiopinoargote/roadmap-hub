---
title: "Sintaxis y variables"
summary: 'Python se lee casi como inglés. Las variables son nombres para valores, sin declarar el tipo, y la sangría muestra la estructura.'
---

## Nombres para valores

Creas una variable al asignarle un valor. Python decide el tipo por ti. Los bloques de código se indican con **sangría**, no con llaves.

```python
name = 'Ana'          # text (str)
age = 31              # whole number (int)
height = 1.68         # decimal (float)
is_admin = False      # True or False (bool)
nothing = None        # no value

print(type(name))                 # <class 'str'>
print(f'{name} is {age} years old')   # f-string

a, b = 1, 2
a, b = b, a           # swap in one line
PI = 3.14159          # UPPERCASE name: a constant by convention
```

```figure
type: layers
caption: "Tipos básicos."
items:
  - label: "str"
    note: "Texto."
    icon: file
  - label: "int, float"
    note: "Números."
    icon: gear
  - label: "bool"
    note: "True o False."
    icon: check
  - label: "None"
    note: "Sin valor."
    icon: box
```

```figure
type: compare
caption: "Estilo de Python."
columns:
  - title: "Python"
    items:
      - "La sangría marca los bloques"
      - "Nombres en snake_case"
      - "Sin punto y coma"
  - title: "Muchos otros lenguajes"
    items:
      - "Las llaves marcan los bloques"
      - "camelCase es común"
      - "El punto y coma termina las líneas"
```

## Errores comunes

- Mezclar tabuladores y espacios. Usa 4 espacios.
- Usar `=` cuando quieres `==` en una comparación.
- Llamar a una variable `list` o `str`, lo que oculta la función incorporada.

## Pruébalo tú mismo

Escribe un script que guarde tu nombre y año de nacimiento e imprima una frase con tu edad, usando un f-string.
