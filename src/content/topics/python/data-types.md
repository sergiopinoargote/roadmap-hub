---
title: 'Data types'
summary: 'Numbers, text and booleans are the building blocks. Knowing how they behave avoids small, odd bugs.'
resources:
  - type: docs
    title: 'The Python tutorial'
    url: https://docs.python.org/3/tutorial/introduction.html
  - type: course
    title: 'Automate the Boring Stuff'
    url: https://automatetheboringstuff.com/
---

## The basics, in action

```python
print(7 / 2)        # 3.5  (true division)
print(7 // 2)       # 3    (floor division)
print(7 % 2)        # 1    (remainder)
print(2 ** 10)      # 1024 (power)

text = 'Hello, Python'
print(text.upper(), text[0], text[-1], text[0:5])   # slicing
print(text.split(', '))                             # ['Hello', 'Python']

print(bool(0), bool(''), bool([]), bool('a'))       # False False False True
print(int('42') + 1, str(42) + '!')                 # convert types
print(0.1 + 0.2 == 0.3)                             # False (float precision)
```

```figure
type: compare
caption: "Mutable or immutable?"
columns:
  - title: "Immutable"
    items:
      - "int, float, str, tuple"
      - "Cannot change in place"
      - "Safe to share"
  - title: "Mutable"
    items:
      - "list, dict, set"
      - "Can change in place"
      - "Copy before changing a shared one"
```

```figure
type: flow
caption: "Truthiness in an if."
items:
  - label: "Value"
    note: "0, \"\", [], None, False"
    icon: box
  - label: "Falsy"
    note: "Treated as False."
    icon: warning
  - label: "Everything else"
    note: "Truthy."
    icon: check
```

- Use `//` for whole-number division.
- Strings can be sliced: `text[1:4]`.
- Convert with `int()`, `float()`, `str()`.
- Use `decimal.Decimal` for money, not floats.

## Common mistakes

- Comparing floats with `==`.
- Adding text and numbers without converting.
- Thinking `a = b` copies a list. It only adds another name.

## Try it yourself

Write a function that takes a price in cents (an int) and returns text like `"12.50"`.
