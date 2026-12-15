---
title: "File e I/O"
summary: 'Leggi e scrivi file con pathlib e l''istruzione with. Il file si chiude sempre, anche se avviene un errore.'
---

## File in poche righe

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
caption: "L'istruzione with."
items:
  - label: "with open(...)"
    note: "Apre il file."
    icon: file
  - label: "Il tuo blocco"
    note: "Legge o scrive."
    icon: code
  - label: "Esce dal blocco"
    note: "Il file si chiude da solo."
    icon: check
```

```figure
type: compare
caption: "Modalità."
columns:
  - title: "\"r\""
    items:
      - "Lettura"
      - "Errore se il file manca"
      - "Predefinita"
  - title: "\"w\" e \"a\""
    items:
      - "w sostituisce il file"
      - "a aggiunge in fondo"
      - "Creato se manca"
```

- Usa `pathlib.Path` per i percorsi. Funziona su ogni sistema.
- Imposta sempre `encoding="utf-8"` per il testo.
- Usa i moduli `json` e `csv` invece di analizzare a mano.

## Errori comuni

- Aprire con `"w"` e cancellare un file che volevi tenere.
- Dimenticare di chiudere senza `with`.
- Leggere un file enorme in una volta. Scorri le righe.

## Provalo tu stesso

Leggi un file di testo, conta le parole e scrivi il risultato in un file JSON.
