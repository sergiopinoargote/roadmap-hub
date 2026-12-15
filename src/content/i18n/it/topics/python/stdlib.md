---
title: "La libreria standard"
summary: 'Python include le "batterie": una grande libreria standard per date, file, matematica, testo e altro. Guardala prima di installare qualcosa.'
---

## Strumenti che arrivano con Python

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
caption: "Moduli utili."
items:
  - label: "datetime"
    note: "Date e orari."
    icon: gear
  - label: "pathlib, os, sys"
    note: "File e sistema."
    icon: file
  - label: "collections"
    note: "Counter, defaultdict, deque."
    icon: box
  - label: "json, csv, re"
    note: "Dati e pattern."
    icon: code
```

```figure
type: compare
caption: "Libreria standard o di terze parti?"
columns:
  - title: "Libreria standard"
    items:
      - "Già installata"
      - "Stabile e documentata"
      - "Prova prima questa"
  - title: "Terze parti"
    items:
      - "Si installa con pip"
      - "Più funzioni"
      - "Necessaria per web, dati, IA"
```

## Errori comuni

- Installare un pacchetto per qualcosa che fa la libreria standard.
- Non leggere la documentazione. `help(module)` e docs.python.org sono ottimi.
- Usare trucchi di stringhe con `os.path` quando `pathlib` è più semplice.

## Provalo tu stesso

Usa `Counter` e `re` per elencare le cinque parole più comuni di un testo.
