---
title: "Eccezioni"
summary: 'Le eccezioni sono il modo in cui Python segnala i problemi. Cattura quelle che sai gestire, lancia le tue e lascia che il resto fermi il programma in modo evidente.'
---

## Quando qualcosa va storto

```python
def read_age(text):
    try:
        age = int(text)
    except ValueError:
        print('Please type a number')
        return None
    except TypeError:
        print('Nothing was given')
        return None
    else:
        return age                  # runs only if no error happened
    finally:
        print('done')               # always runs

class InvalidAgeError(Exception):
    pass

def check_age(age):
    if age < 0:
        raise InvalidAgeError(f'Age cannot be negative: {age}')
    return age

try:
    check_age(-5)
except InvalidAgeError as e:
    print('Caught:', e)
```

```figure
type: flow
caption: "try, except, else, finally."
items:
  - label: "try"
    note: "Codice rischioso."
    icon: code
  - label: "except"
    note: "Gestisce un errore specifico."
    icon: warning
  - label: "else"
    note: "Solo se non ci sono errori."
    icon: check
  - label: "finally"
    note: "Pulisce sempre."
    icon: gear
```

```figure
type: compare
caption: "Specifico o ampio?"
columns:
  - title: "except ValueError"
    items:
      - "Cattura un problema noto"
      - "Gli altri bug emergono comunque"
      - "Consigliato"
  - title: "except Exception"
    items:
      - "Cattura quasi tutto"
      - "Può nascondere bug reali"
      - "Solo al livello più alto, con registrazione"
```

## Errori comuni

- Un `except:` nudo che nasconde ogni errore, anche Ctrl+C.
- Catturare un errore e non farci nulla.
- Usare le eccezioni per il flusso normale quando un semplice `if` è più chiaro.

## Provalo tu stesso

Scrivi `safe_divide(a, b)` che restituisca `None` in caso di divisione per zero, e una versione che lanci invece un errore personalizzato.
