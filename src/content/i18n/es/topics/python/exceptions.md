---
title: "Excepciones"
summary: 'Las excepciones son cómo Python informa de problemas. Captura las que puedas manejar, lanza las tuyas y deja que el resto detenga el programa con ruido.'
---

## Cuando algo sale mal

```python
def read_age(text):
    try:
        age = int(text)
    except ValueError:
        print('Please type a number')
        return None
    except TypeError:
        print('Nothing was given')
        return None
    else:
        return age                  # runs only if no error happened
    finally:
        print('done')               # always runs

class InvalidAgeError(Exception):
    pass

def check_age(age):
    if age < 0:
        raise InvalidAgeError(f'Age cannot be negative: {age}')
    return age

try:
    check_age(-5)
except InvalidAgeError as e:
    print('Caught:', e)
```

```figure
type: flow
caption: "try, except, else, finally."
items:
  - label: "try"
    note: "Código arriesgado."
    icon: code
  - label: "except"
    note: "Maneja un error específico."
    icon: warning
  - label: "else"
    note: "Solo si no hubo error."
    icon: check
  - label: "finally"
    note: "Siempre limpia."
    icon: gear
```

```figure
type: compare
caption: "¿Específico o amplio?"
columns:
  - title: "except ValueError"
    items:
      - "Captura un problema conocido"
      - "Otros errores siguen apareciendo"
      - "Recomendado"
  - title: "except Exception"
    items:
      - "Captura casi todo"
      - "Puede ocultar errores reales"
      - "Solo en el nivel superior, con registro"
```

## Errores comunes

- Un `except:` vacío que oculta todo error, incluso Ctrl+C.
- Capturar un error y no hacer nada con él.
- Usar excepciones para el flujo normal cuando un simple `if` es más claro.

## Pruébalo tú mismo

Escribe `safe_divide(a, b)` que devuelva `None` ante una división por cero, y una versión que lance un error propio.
