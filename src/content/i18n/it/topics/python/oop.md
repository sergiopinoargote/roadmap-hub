---
title: "Classi e oggetti"
summary: 'Le classi riuniscono i dati e le funzioni che lavorano su di essi. Gli oggetti sono le cose che crei da una classe.'
---

## Progetti e oggetti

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
caption: "Dalla classe all'oggetto."
items:
  - label: "class"
    note: "Il progetto."
    icon: file
  - label: "__init__"
    note: "Prepara ogni oggetto."
    icon: gear
  - label: "Oggetto"
    note: "Ha i propri dati."
    icon: box
  - label: "Metodi"
    note: "Azioni su quei dati."
    icon: code
```

```figure
type: compare
caption: "Ereditarietà o composizione?"
columns:
  - title: "Ereditarietà"
    items:
      - "Relazione \"è un\""
      - "Riutilizza una classe genitore"
      - "Può ingarbugliarsi"
  - title: "Composizione"
    items:
      - "Relazione \"ha un\""
      - "Metti un oggetto dentro un altro"
      - "Di solito più flessibile"
```

- `self` è l'oggetto su cui lavora un metodo.
- `@property` fa sì che un metodo si legga come un attributo.
- `__str__` controlla come l'oggetto viene stampato.

## Errori comuni

- Dimenticare `self` come primo parametro.
- Condividere per sbaglio un attributo di classe mutabile.
- Creare una classe quando bastava una funzione o un dict.

## Provalo tu stesso

Crea una classe `Rectangle` con larghezza e altezza, un metodo `area()` e una sottoclasse `Square`.
