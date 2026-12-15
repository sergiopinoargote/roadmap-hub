---
title: "Clases y objetos"
summary: 'Las clases juntan datos y las funciones que trabajan con ellos. Los objetos son las cosas que creas a partir de una clase.'
---

## Planos y objetos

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
caption: "De la clase al objeto."
items:
  - label: "class"
    note: "El plano."
    icon: file
  - label: "__init__"
    note: "Prepara cada objeto."
    icon: gear
  - label: "Objeto"
    note: "Tiene sus propios datos."
    icon: box
  - label: "Métodos"
    note: "Acciones sobre esos datos."
    icon: code
```

```figure
type: compare
caption: "¿Herencia o composición?"
columns:
  - title: "Herencia"
    items:
      - "Relación \"es un\""
      - "Reutiliza una clase padre"
      - "Puede enredarse"
  - title: "Composición"
    items:
      - "Relación \"tiene un\""
      - "Pon un objeto dentro de otro"
      - "Normalmente más flexible"
```

- `self` es el objeto sobre el que trabaja un método.
- `@property` hace que un método se lea como un atributo.
- `__str__` controla cómo se imprime el objeto.

## Errores comunes

- Olvidar `self` como primer parámetro.
- Compartir sin querer un atributo de clase mutable.
- Crear una clase cuando bastaba una función o un dict.

## Pruébalo tú mismo

Crea una clase `Rectangle` con ancho y alto, un método `area()` y una subclase `Square`.
