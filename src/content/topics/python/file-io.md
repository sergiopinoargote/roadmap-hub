---
title: 'Files and I/O'
summary: 'Read and write files with pathlib and the with statement. The file always closes, even if an error happens.'
resources:
  - type: docs
    title: 'Reading and writing files'
    url: https://docs.python.org/3/tutorial/inputoutput.html
  - type: docs
    title: 'pathlib'
    url: https://docs.python.org/3/library/pathlib.html
---

## Files in a few lines

```python
from pathlib import Path
import json, csv

path = Path('notes.txt')

path.write_text('first line\nsecond line\n', encoding='utf-8')
print(path.read_text(encoding='utf-8'))

with open('notes.txt', encoding='utf-8') as f:     # closes the file for you
    for line in f:
        print(line.strip())

data = {'name': 'Ana', 'tags': ['py']}
Path('data.json').write_text(json.dumps(data, indent=2), encoding='utf-8')
loaded = json.loads(Path('data.json').read_text(encoding='utf-8'))

with open('people.csv', newline='', encoding='utf-8') as f:
    for row in csv.DictReader(f):
        print(row['name'])
```

```figure
type: flow
caption: "The with statement."
items:
  - label: "with open(...)"
    note: "Opens the file."
    icon: file
  - label: "Your block"
    note: "Read or write."
    icon: code
  - label: "Leaves the block"
    note: "File closes by itself."
    icon: check
```

```figure
type: compare
caption: "Modes."
columns:
  - title: "\"r\""
    items:
      - "Read"
      - "Error if the file is missing"
      - "Default"
  - title: "\"w\" and \"a\""
    items:
      - "w replaces the file"
      - "a adds to the end"
      - "Created if missing"
```

- Use `pathlib.Path` for paths. It works on every system.
- Always set `encoding="utf-8"` for text.
- Use `json` and `csv` modules instead of parsing by hand.

## Common mistakes

- Opening with `"w"` and wiping a file you wanted to keep.
- Forgetting to close without `with`.
- Reading a huge file at once. Loop over lines instead.

## Try it yourself

Read a text file, count the words, and write the result to a JSON file.
