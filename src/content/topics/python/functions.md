---
title: 'Functions'
summary: 'A function packs a task under a name. Give it inputs, get a result, and reuse it as many times as you like.'
resources:
  - type: docs
    title: 'Defining functions'
    url: https://docs.python.org/3/tutorial/controlflow.html#defining-functions
  - type: docs
    title: 'Style guide (PEP 8)'
    url: https://peps.python.org/pep-0008/
---

## Name a task, reuse it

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
caption: "Inside a call."
items:
  - label: "Arguments"
    note: "The values you pass."
    icon: user
  - label: "Body"
    note: "Indented steps."
    icon: gear
  - label: "return"
    note: "The result."
    icon: check
```

```figure
type: compare
caption: "Argument kinds."
columns:
  - title: "Positional and keyword"
    items:
      - "greet(\"Ana\", \"Hi\")"
      - "greet(\"Ana\", greeting=\"Hi\")"
      - "Defaults when omitted"
  - title: "*args and **kwargs"
    items:
      - "Any number of values"
      - "Collected in a tuple or dict"
      - "Good for flexible tools"
```

## Common mistakes

- A mutable default like `items=[]`. Use `None`.
- Forgetting `return`. The result is `None`.
- Functions that do too much. One job each.

## Try it yourself

Write `average(*numbers)` that returns the mean, and returns `None` when no numbers are given.
