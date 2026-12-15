---
title: 'Testing with pytest'
summary: 'pytest finds functions that start with test_ and runs them. A plain assert is all you need to check a result.'
resources:
  - type: docs
    title: 'pytest documentation'
    url: https://docs.pytest.org/en/stable/
  - type: docs
    title: 'unittest'
    url: https://docs.python.org/3/library/unittest.html
---

## Tests in plain Python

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
caption: "What pytest does."
items:
  - label: "Finds test_*.py"
    note: "Automatically."
    icon: file
  - label: "Runs each test"
    note: "Independently."
    icon: gear
  - label: "assert"
    note: "Pass or fail."
    icon: check
  - label: "Report"
    note: "Which failed and why."
    icon: terminal
```

```figure
type: layers
caption: "Handy features."
items:
  - label: "assert"
    note: "Plain comparisons, clear errors."
    icon: check
  - label: "parametrize"
    note: "Many cases, one test."
    icon: box
  - label: "fixture"
    note: "Shared set-up."
    icon: gear
  - label: "raises"
    note: "Expect an error."
    icon: warning
```

## Common mistakes

- Tests that depend on the order they run.
- Testing the framework, not your code.
- Only the happy path. Test errors and edges.

## Try it yourself

Write three tests for a `slugify(text)` function: a normal sentence, extra spaces, and an empty string.
