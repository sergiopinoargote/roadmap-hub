---
title: "Archivos y E/S"
summary: 'Lee y escribe archivos con pathlib y la sentencia with. El archivo siempre se cierra, aunque ocurra un error.'
---

## Archivos en pocas líneas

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
caption: "La sentencia with."
items:
  - label: "with open(...)"
    note: "Abre el archivo."
    icon: file
  - label: "Tu bloque"
    note: "Lee o escribe."
    icon: code
  - label: "Sale del bloque"
    note: "El archivo se cierra solo."
    icon: check
```

```figure
type: compare
caption: "Modos."
columns:
  - title: "\"r\""
    items:
      - "Leer"
      - "Error si falta el archivo"
      - "Por defecto"
  - title: "\"w\" y \"a\""
    items:
      - "w reemplaza el archivo"
      - "a añade al final"
      - "Se crea si falta"
```

- Usa `pathlib.Path` para las rutas. Funciona en todos los sistemas.
- Pon siempre `encoding="utf-8"` en texto.
- Usa los módulos `json` y `csv` en vez de analizar a mano.

## Errores comunes

- Abrir con `"w"` y borrar un archivo que querías conservar.
- Olvidar cerrar sin `with`.
- Leer un archivo enorme de una vez. Recorre las líneas.

## Pruébalo tú mismo

Lee un archivo de texto, cuenta las palabras y escribe el resultado en un archivo JSON.
