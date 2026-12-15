---
title: 'The standard library'
summary: 'Python comes with "batteries included": a large standard library for dates, files, math, text and more. Check it before installing anything.'
resources:
  - type: docs
    title: 'Standard library'
    url: https://docs.python.org/3/library/index.html
  - type: docs
    title: 'The Python tutorial'
    url: https://docs.python.org/3/tutorial/stdlib.html
---

## Tools that ship with Python

```python
from datetime import datetime, timedelta
from pathlib import Path
from collections import Counter, defaultdict
import random, math, re, os, sys

print(datetime.now() + timedelta(days=7))
print(Counter('banana').most_common(2))        # [('a', 3), ('n', 2)]

groups = defaultdict(list)
for word in ['apple', 'avocado', 'banana']:
    groups[word[0]].append(word)               # no KeyError

print(random.choice(['a', 'b', 'c']), math.sqrt(16))
print(re.findall(r'\d+', 'a1b22c333'))         # ['1', '22', '333']
print(os.environ.get('HOME'), sys.argv)
```

```figure
type: layers
caption: "Useful modules."
items:
  - label: "datetime"
    note: "Dates and times."
    icon: gear
  - label: "pathlib, os, sys"
    note: "Files and the system."
    icon: file
  - label: "collections"
    note: "Counter, defaultdict, deque."
    icon: box
  - label: "json, csv, re"
    note: "Data and patterns."
    icon: code
```

```figure
type: compare
caption: "Standard library or third party?"
columns:
  - title: "Standard library"
    items:
      - "Already installed"
      - "Stable and documented"
      - "Try this first"
  - title: "Third party"
    items:
      - "Install with pip"
      - "More features"
      - "Needed for web, data, AI"
```

## Common mistakes

- Installing a package for something the standard library does.
- Not reading the docs. `help(module)` and docs.python.org are great.
- Using `os.path` string tricks when `pathlib` is simpler.

## Try it yourself

Use `Counter` and `re` to list the five most common words in a text.
