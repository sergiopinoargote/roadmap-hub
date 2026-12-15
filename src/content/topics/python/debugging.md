---
title: 'Debugging'
summary: 'Debugging is finding why code does not do what you expect. Read the error, look at real values, and change one thing at a time.'
resources:
  - type: docs
    title: 'pdb'
    url: https://docs.python.org/3/library/pdb.html
  - type: docs
    title: 'Errors and exceptions'
    url: https://docs.python.org/3/tutorial/errors.html
---

## A calm method

Do not guess. The error message and the real values usually point to the cause.

```python
# 1. Read the traceback from the bottom up
# Traceback (most recent call last):
#   File "app.py", line 12, in <module>
#     total = add(1, '2')
#   File "app.py", line 5, in add
#     return a + b
# TypeError: unsupported operand type(s) for +: 'int' and 'str'

# 2. Look at values
print(f'{a=} {b=}')            # prints a=1 b='2'

# 3. Stop and inspect
breakpoint()                   # opens pdb at this line
# n = next line, s = step in, c = continue, p x = print x, q = quit

# 4. Use logging instead of many prints
import logging
logging.basicConfig(level=logging.DEBUG)
logging.debug('user=%s', user)
```

```figure
type: flow
caption: "A debugging loop."
items:
  - label: "Reproduce"
    note: "Make it fail every time."
    icon: warning
  - label: "Read the error"
    note: "Bottom line first."
    icon: file
  - label: "Inspect values"
    note: "print or breakpoint()."
    icon: gear
  - label: "Fix and test"
    note: "One change at a time."
    icon: check
```

```figure
type: compare
caption: "print or debugger?"
columns:
  - title: "print / logging"
    items:
      - "Quick for a simple case"
      - "Shows what happened over time"
      - "Remove the noise afterwards"
  - title: "breakpoint() / pdb"
    items:
      - "Pause and look around"
      - "Step line by line"
      - "Best for tricky logic"
```

## Common mistakes

- Changing many things at once.
- Not reading the traceback. The last line tells you the type of error.
- Leaving debug prints or `breakpoint()` in finished code.

## Try it yourself

Take a function with a bug, add a `breakpoint()`, step through it and find the line where a value stops being what you expect.
