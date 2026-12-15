---
title: "Módulos y paquetes"
summary: 'Un módulo es un archivo de Python que puedes importar. Un paquete es una carpeta de módulos. Mantienen ordenados los programas grandes.'
---

## Un archivo, un tema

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
caption: "De pequeño a grande."
items:
  - label: "Módulo"
    note: "Un archivo .py."
    icon: file
  - label: "Paquete"
    note: "Una carpeta con módulos."
    icon: box
  - label: "Librería"
    note: "Un paquete que instalas."
    icon: cloud
```

```figure
type: flow
caption: "Qué hace `import`."
items:
  - label: "import utils"
    note: "Python busca el archivo."
    icon: gear
  - label: "Lo ejecuta una vez"
    note: "Se ejecuta el código de nivel superior."
    icon: code
  - label: "El nombre está listo"
    note: "Usa utils.slugify."
    icon: check
```

`if __name__ == "__main__":` permite que un archivo funcione como script y como módulo sin ejecutar la parte del script al importarlo.

## Errores comunes

- Llamar a tu archivo como un módulo estándar, como `random.py`. Oculta al real.
- Imports circulares, donde dos archivos se importan entre sí.
- `from x import *`, que oculta de dónde vienen los nombres.

## Pruébalo tú mismo

Divide un script en `main.py` y `helpers.py`. Importa una función del segundo y ejecuta el primero.
