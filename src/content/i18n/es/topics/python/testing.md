---
title: "Pruebas con pytest"
summary: 'pytest encuentra las funciones que empiezan con test_ y las ejecuta. Un simple assert basta para comprobar un resultado.'
---

## Tests en Python normal

```python
# tests/test_prices.py
import pytest
from prices import apply_discount

def test_ten_percent_off():
    assert apply_discount(200, 10) == 180

def test_zero_discount():
    assert apply_discount(50, 0) == 50

def test_negative_discount_is_rejected():
    with pytest.raises(ValueError):
        apply_discount(100, -5)

@pytest.mark.parametrize('price, percent, expected', [
    (100, 50, 50),
    (80, 25, 60),
    (10, 100, 0),
])
def test_many_cases(price, percent, expected):
    assert apply_discount(price, percent) == expected

@pytest.fixture
def user():
    return {'name': 'Ana', 'active': True}

def test_user_is_active(user):
    assert user['active']

# run: pytest -q
```

```figure
type: flow
caption: "Qué hace pytest."
items:
  - label: "Encuentra test_*.py"
    note: "Automáticamente."
    icon: file
  - label: "Ejecuta cada test"
    note: "De forma independiente."
    icon: gear
  - label: "assert"
    note: "Pasa o falla."
    icon: check
  - label: "Informe"
    note: "Cuál falló y por qué."
    icon: terminal
```

```figure
type: layers
caption: "Funciones útiles."
items:
  - label: "assert"
    note: "Comparaciones simples, errores claros."
    icon: check
  - label: "parametrize"
    note: "Muchos casos, un test."
    icon: box
  - label: "fixture"
    note: "Preparación compartida."
    icon: gear
  - label: "raises"
    note: "Espera un error."
    icon: warning
```

## Errores comunes

- Tests que dependen del orden de ejecución.
- Probar el framework, no tu código.
- Solo el camino feliz. Prueba errores y casos límite.

## Pruébalo tú mismo

Escribe tres tests para una función `slugify(text)`: una frase normal, espacios extra y una cadena vacía.
