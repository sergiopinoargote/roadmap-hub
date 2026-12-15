---
title: 'Comprehensions'
summary: 'A comprehension builds a list, dict or set in one readable line. It is the Python way to transform and filter data.'
resources:
  - type: docs
    title: 'List comprehensions'
    url: https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions
  - type: docs
    title: 'Style guide (PEP 8)'
    url: https://peps.python.org/pep-0008/
---

## A loop in one line

```python
squares = [n * n for n in range(5)]                 # [0, 1, 4, 9, 16]
evens   = [n for n in range(10) if n % 2 == 0]      # filter
names   = {u['id']: u['name'] for u in users}       # dict comprehension
unique  = {w.lower() for w in words}                # set comprehension
total   = sum(n * n for n in range(1000))           # generator: no list in memory

# Same thing as a loop
squares = []
for n in range(5):
    squares.append(n * n)
```

```figure
type: flow
caption: "Read it left to right."
items:
  - label: "[n * n"
    note: "What to put in the result."
    icon: code
  - label: "for n in range(5)"
    note: "Where values come from."
    icon: box
  - label: "if n % 2 == 0]"
    note: "Optional filter."
    icon: gear
```

```figure
type: compare
caption: "Comprehension or loop?"
columns:
  - title: "Comprehension"
    items:
      - "One simple transformation"
      - "Short and clear"
      - "Builds the result for you"
  - title: "Regular loop"
    items:
      - "Several steps or side effects"
      - "Easier to debug"
      - "Better when it gets long"
```

## Common mistakes

- Nesting three loops in one comprehension. Use a normal loop.
- Using a comprehension only for side effects like `print`.
- Building a huge list when a generator `( ... )` would do.

## Try it yourself

From a list of words, build a dictionary that maps each word longer than 3 letters to its length.
