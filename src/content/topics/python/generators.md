---
title: 'Iterators and generators'
summary: 'A generator gives values one at a time, only when asked. It saves memory and can describe endless sequences.'
resources:
  - type: docs
    title: 'Generators'
    url: https://docs.python.org/3/tutorial/classes.html#generators
  - type: docs
    title: 'Functional programming HOWTO'
    url: https://docs.python.org/3/howto/functional.html
---

## Lazy sequences

A function with `yield` does not run to the end. It pauses at each `yield` and continues on the next request.

```python
def countdown(n):
    while n > 0:
        yield n          # pause here and give a value
        n -= 1

for x in countdown(3):
    print(x)             # 3 2 1

def read_lines(path):
    with open(path, encoding='utf-8') as f:
        for line in f:
            yield line.strip()       # one line in memory at a time

squares = (n * n for n in range(1_000_000))   # generator expression
print(next(squares), next(squares))           # 0 1
```

```figure
type: compare
caption: "List or generator?"
columns:
  - title: "List"
    items:
      - "All values built now"
      - "Uses memory for all of them"
      - "Can be reused and indexed"
  - title: "Generator"
    items:
      - "One value at a time"
      - "Uses almost no memory"
      - "Can be read only once"
```

```figure
type: flow
caption: "Reading a big file."
items:
  - label: "Open file"
    note: "Nothing loaded yet."
    icon: file
  - label: "yield a line"
    note: "One line in memory."
    icon: code
  - label: "Process it"
    note: "Then ask for the next."
    icon: gear
```

## Common mistakes

- Looping over the same generator twice. The second time it is empty.
- Turning it into a list with `list()` and losing the benefit.
- Using `return` with a value when you meant `yield`.

## Try it yourself

Write a generator `fibonacci()` that never ends, and print the first ten values using `itertools.islice`.
