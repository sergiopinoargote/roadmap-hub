---
title: 'Type hints'
summary: 'Type hints describe what your functions expect and return. Python ignores them, but your editor and tools use them to find bugs.'
resources:
  - type: docs
    title: 'typing module'
    url: https://docs.python.org/3/library/typing.html
  - type: docs
    title: 'Style guide (PEP 8)'
    url: https://peps.python.org/pep-0008/
---

## Notes that tools can read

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
caption: "Hints at work."
items:
  - label: "You write hints"
    note: "name: str, -> int."
    icon: code
  - label: "Checker reads them"
    note: "mypy or pyright."
    icon: gear
  - label: "Mistake found"
    note: "Before running."
    icon: warning
```

```figure
type: compare
caption: "Typed or untyped?"
columns:
  - title: "Untyped"
    items:
      - "Clear only by reading the code"
      - "Bugs appear at runtime"
      - "Weak autocomplete"
  - title: "Typed"
    items:
      - "Intent is documented"
      - "Many bugs found early"
      - "Strong autocomplete"
```

- Use `X | None` for optional values.
- `list[int]`, `dict[str, int]` describe containers.
- `dataclass` gives you a typed class with little code.

## Common mistakes

- Thinking hints are checked when the program runs.
- Using `Any` everywhere, which switches checking off.
- Trusting types for data from outside. Validate it with a library such as pydantic.

## Try it yourself

Add type hints to three functions of your own, run `mypy`, and fix what it reports.
