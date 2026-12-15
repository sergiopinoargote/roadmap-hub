---
title: 'Modules and packages'
summary: 'A module is a Python file you can import. A package is a folder of modules. They keep large programs organized.'
resources:
  - type: docs
    title: 'Modules'
    url: https://docs.python.org/3/tutorial/modules.html
  - type: docs
    title: 'The standard library'
    url: https://docs.python.org/3/library/index.html
---

## One file, one topic

```python
# utils.py
def slugify(text):
    return text.lower().strip().replace(' ', '-')

PREFIX = 'post'

# main.py
import utils
from utils import slugify, PREFIX
from math import sqrt as square_root

print(utils.slugify('Hello World'))   # hello-world
print(slugify('Python Modules'))
print(square_root(16))                 # 4.0

# Only run this when the file is executed directly, not when imported
if __name__ == '__main__':
    print('Running main')
```

```figure
type: layers
caption: "From small to large."
items:
  - label: "Module"
    note: "One .py file."
    icon: file
  - label: "Package"
    note: "A folder with modules."
    icon: box
  - label: "Library"
    note: "A package you install."
    icon: cloud
```

```figure
type: flow
caption: "What `import` does."
items:
  - label: "import utils"
    note: "Python looks for the file."
    icon: gear
  - label: "Runs it once"
    note: "Top-level code executes."
    icon: code
  - label: "Name is ready"
    note: "Use utils.slugify."
    icon: check
```

`if __name__ == "__main__":` lets a file work both as a script and as a module without running the script part on import.

## Common mistakes

- Naming your file like a standard module, such as `random.py`. It hides the real one.
- Circular imports, where two files import each other.
- `from x import *`, which hides where names come from.

## Try it yourself

Split a script into `main.py` and `helpers.py`. Import a function from the second and run the first.
