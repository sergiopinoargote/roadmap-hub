---
title: 'Syntax and variables'
summary: 'Python reads like plain English. Variables are names for values, with no type to declare, and indentation shows structure.'
resources:
  - type: docs
    title: 'The Python tutorial'
    url: https://docs.python.org/3/tutorial/introduction.html
  - type: docs
    title: 'Style guide (PEP 8)'
    url: https://peps.python.org/pep-0008/
---

## Names for values

You create a variable by assigning a value. Python decides the type for you. Blocks of code are shown by **indentation**, not by braces.

```python
name = 'Ana'          # text (str)
age = 31              # whole number (int)
height = 1.68         # decimal (float)
is_admin = False      # True or False (bool)
nothing = None        # no value

print(type(name))                 # <class 'str'>
print(f'{name} is {age} years old')   # f-string

a, b = 1, 2
a, b = b, a           # swap in one line
PI = 3.14159          # UPPERCASE name: a constant by convention
```

```figure
type: layers
caption: "Basic types."
items:
  - label: "str"
    note: "Text."
    icon: file
  - label: "int, float"
    note: "Numbers."
    icon: gear
  - label: "bool"
    note: "True or False."
    icon: check
  - label: "None"
    note: "No value."
    icon: box
```

```figure
type: compare
caption: "Python style."
columns:
  - title: "Python"
    items:
      - "Indentation marks blocks"
      - "snake_case names"
      - "No semicolons"
  - title: "Many other languages"
    items:
      - "Braces mark blocks"
      - "camelCase is common"
      - "Semicolons end lines"
```

## Common mistakes

- Mixing tabs and spaces. Use 4 spaces.
- Using `=` when you mean `==` in a comparison.
- Naming a variable `list` or `str`, which hides the built-in.

## Try it yourself

Write a script that stores your name and birth year and prints a sentence with your age, using an f-string.
