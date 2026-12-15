---
title: "La biblioteca estándar"
summary: 'Python viene con "baterías incluidas": una gran biblioteca estándar para fechas, archivos, matemáticas, texto y más. Mírala antes de instalar nada.'
---

## Herramientas que vienen con Python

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
caption: "Módulos útiles."
items:
  - label: "datetime"
    note: "Fechas y horas."
    icon: gear
  - label: "pathlib, os, sys"
    note: "Archivos y sistema."
    icon: file
  - label: "collections"
    note: "Counter, defaultdict, deque."
    icon: box
  - label: "json, csv, re"
    note: "Datos y patrones."
    icon: code
```

```figure
type: compare
caption: "¿Biblioteca estándar o de terceros?"
columns:
  - title: "Biblioteca estándar"
    items:
      - "Ya instalada"
      - "Estable y documentada"
      - "Prueba esto primero"
  - title: "De terceros"
    items:
      - "Se instala con pip"
      - "Más funciones"
      - "Necesaria para web, datos, IA"
```

## Errores comunes

- Instalar un paquete para algo que hace la biblioteca estándar.
- No leer la documentación. `help(module)` y docs.python.org son geniales.
- Usar trucos de strings con `os.path` cuando `pathlib` es más simple.

## Pruébalo tú mismo

Usa `Counter` y `re` para listar las cinco palabras más comunes de un texto.
