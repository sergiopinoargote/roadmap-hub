---
title: "Controllo del flusso"
summary: 'if, for e while decidono cosa viene eseguito e quante volte. Python usa l''indentazione al posto delle graffe.'
---

## Decidere e ripetere

```python
age = 20

if age >= 18:
    print('adult')
elif age >= 13:
    print('teen')
else:
    print('child')

for i in range(3):               # 0, 1, 2
    print(i)

for name in ['Ana', 'Luis']:
    print(name)

count = 0
while count < 3:
    count += 1
    if count == 2:
        continue                 # skip the rest of this round
    print(count)

for n in [1, 2, 3]:
    if n == 2:
        break                    # leave the loop
else:
    print('no break happened')   # runs only if the loop was not broken
```

```figure
type: flow
caption: "Come funziona un ciclo."
items:
  - label: "Controlla la condizione"
    note: "C'è ancora da fare?"
    icon: gear
  - label: "Esegue il blocco"
    note: "Righe indentate."
    icon: code
  - label: "Ripete"
    note: "Torna al controllo."
    icon: box
  - label: "Finito"
    note: "Si va avanti."
    icon: check
```

```figure
type: compare
caption: "for o while?"
columns:
  - title: "for"
    items:
      - "Scorre una collezione nota"
      - "O un intervallo di numeri"
      - "Il più comune"
  - title: "while"
    items:
      - "Ripete finché una condizione cambia"
      - "Numero di giri sconosciuto"
      - "Attenzione ai cicli infiniti"
```

- `range(start, stop, step)` si ferma **prima** di `stop`.
- `enumerate(items)` dà indice e valore insieme.
- `zip(a, b)` scorre due liste insieme.

## Errori comuni

- Un ciclo `while` che non cambia mai la sua condizione.
- Dimenticare i due punti dopo `if`, `for` o `while`.
- Usare `range(len(x))` quando `for item in x` è più semplice.

## Provalo tu stesso

Stampa i numeri da 1 a 30. Per i multipli di 3 stampa "Fizz", di 5 "Buzz", di entrambi "FizzBuzz".
