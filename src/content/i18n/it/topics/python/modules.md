---
title: "Moduli e pacchetti"
summary: 'Un modulo è un file Python che puoi importare. Un pacchetto è una cartella di moduli. Tengono in ordine i programmi grandi.'
---

## Un file, un argomento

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
caption: "Da piccolo a grande."
items:
  - label: "Modulo"
    note: "Un file .py."
    icon: file
  - label: "Pacchetto"
    note: "Una cartella con moduli."
    icon: box
  - label: "Libreria"
    note: "Un pacchetto che installi."
    icon: cloud
```

```figure
type: flow
caption: "Cosa fa `import`."
items:
  - label: "import utils"
    note: "Python cerca il file."
    icon: gear
  - label: "Lo esegue una volta"
    note: "Il codice di primo livello viene eseguito."
    icon: code
  - label: "Il nome è pronto"
    note: "Usa utils.slugify."
    icon: check
```

`if __name__ == "__main__":` permette a un file di funzionare sia come script sia come modulo senza eseguire la parte di script all'importazione.

## Errori comuni

- Chiamare il tuo file come un modulo standard, come `random.py`. Nasconde quello vero.
- Import circolari, in cui due file si importano a vicenda.
- `from x import *`, che nasconde da dove arrivano i nomi.

## Provalo tu stesso

Dividi uno script in `main.py` e `helpers.py`. Importa una funzione dal secondo ed esegui il primo.
