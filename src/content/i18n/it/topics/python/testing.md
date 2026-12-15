---
title: "Test con pytest"
summary: 'pytest trova le funzioni che iniziano con test_ e le esegue. Un semplice assert basta per controllare un risultato.'
---

## Test in Python semplice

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
caption: "Cosa fa pytest."
items:
  - label: "Trova test_*.py"
    note: "Automaticamente."
    icon: file
  - label: "Esegue ogni test"
    note: "In modo indipendente."
    icon: gear
  - label: "assert"
    note: "Passa o fallisce."
    icon: check
  - label: "Rapporto"
    note: "Quale è fallito e perché."
    icon: terminal
```

```figure
type: layers
caption: "Funzioni utili."
items:
  - label: "assert"
    note: "Confronti semplici, errori chiari."
    icon: check
  - label: "parametrize"
    note: "Molti casi, un test."
    icon: box
  - label: "fixture"
    note: "Preparazione condivisa."
    icon: gear
  - label: "raises"
    note: "Si aspetta un errore."
    icon: warning
```

## Errori comuni

- Test che dipendono dall'ordine di esecuzione.
- Testare il framework, non il tuo codice.
- Solo il percorso felice. Testa errori e casi limite.

## Provalo tu stesso

Scrivi tre test per una funzione `slugify(text)`: una frase normale, spazi extra e una stringa vuota.
