---
title: 'Classes and objects'
summary: 'Classes bundle data and the functions that work on it. Objects are the things you create from a class.'
resources:
  - type: docs
    title: 'Classes'
    url: https://docs.python.org/3/tutorial/classes.html
  - type: docs
    title: 'dataclasses'
    url: https://docs.python.org/3/library/dataclasses.html
---

## Blueprints and objects

```python
class BankAccount:
    interest = 0.02                      # shared by all accounts

    def __init__(self, owner, balance=0):
        self.owner = owner               # data of this object
        self._balance = balance          # leading _ means "internal"

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError('Amount must be positive')
        self._balance += amount

    @property
    def balance(self):
        return self._balance

    def __str__(self):
        return f'{self.owner}: {self._balance}'

class SavingsAccount(BankAccount):       # inherits everything
    def add_interest(self):
        self.deposit(self._balance * self.interest)

acc = SavingsAccount('Ana', 100)
acc.add_interest()
print(acc, acc.balance)
```

```figure
type: flow
caption: "From class to object."
items:
  - label: "class"
    note: "The blueprint."
    icon: file
  - label: "__init__"
    note: "Sets up each object."
    icon: gear
  - label: "Object"
    note: "Has its own data."
    icon: box
  - label: "Methods"
    note: "Actions on that data."
    icon: code
```

```figure
type: compare
caption: "Inheritance or composition?"
columns:
  - title: "Inheritance"
    items:
      - "\"is a\" relationship"
      - "Reuses a parent class"
      - "Can become tangled"
  - title: "Composition"
    items:
      - "\"has a\" relationship"
      - "Put one object inside another"
      - "Usually more flexible"
```

- `self` is the object a method works on.
- `@property` makes a method read like an attribute.
- `__str__` controls how the object prints.

## Common mistakes

- Forgetting `self` as the first parameter.
- Sharing a mutable class attribute by accident.
- Making a class when a function or dict is enough.

## Try it yourself

Create a `Rectangle` class with width and height, an `area()` method, and a `Square` subclass.
