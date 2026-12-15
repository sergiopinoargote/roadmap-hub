---
title: 'Lists, dicts and sets'
summary: 'Lists, tuples, dictionaries and sets hold many values. Each one fits a different job.'
resources:
  - type: docs
    title: 'Data structures'
    url: https://docs.python.org/3/tutorial/datastructures.html
  - type: course
    title: 'Automate the Boring Stuff'
    url: https://automatetheboringstuff.com/
---

## Four ways to hold many values

```python
fruits = ['apple', 'banana']          # list: ordered, changeable
fruits.append('cherry')
print(fruits[0], fruits[-1], len(fruits))

point = (3, 4)                         # tuple: ordered, fixed
x, y = point

user = {'name': 'Ana', 'age': 31}      # dict: key -> value
user['city'] = 'Lima'
print(user.get('email', 'unknown'))    # safe lookup with default

tags = {'py', 'web', 'py'}             # set: unique values
print(tags)                            # {'py', 'web'}
print('py' in tags)                    # fast membership test
```

```figure
type: layers
caption: "Which one?"
items:
  - label: "list"
    note: "Ordered items you change."
    icon: box
  - label: "tuple"
    note: "Fixed group, like a point."
    icon: lock
  - label: "dict"
    note: "Look up a value by key."
    icon: database
  - label: "set"
    note: "Unique items, fast \"is it in?\"."
    icon: check
```

```figure
type: compare
caption: "list or set for membership?"
columns:
  - title: "list"
    items:
      - "`x in items` checks one by one"
      - "Slow for big data"
      - "Keeps order and duplicates"
  - title: "set"
    items:
      - "`x in items` is near instant"
      - "Fast for big data"
      - "No order, no duplicates"
```

## Common mistakes

- Changing a list while looping over it.
- Using `d["key"]` and getting `KeyError`. Use `d.get("key")`.
- Using a list as a default argument value. It is shared between calls.

## Try it yourself

Count how many times each word appears in a sentence using a dictionary.
