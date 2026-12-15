---
title: "Basi di matematica"
summary: 'Servono solo quattro idee di matematica per capire il ML: vettori e matrici, probabilità, statistica e pendenze (derivate).'
---

## Giusto la matematica necessaria

```python
import numpy as np

# Vectors and the dot product: how similar are two directions?
a = np.array([1, 2, 3]);  b = np.array([4, 5, 6])
print(np.dot(a, b))                                 # 32
cos = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))   # cosine similarity ~ 0.97

# Matrices: a table of numbers; multiplication mixes inputs into outputs
W = np.array([[0.5, 0.2], [0.1, 0.9]]);  x = np.array([1.0, 2.0])
print(W @ x)                                        # [0.9, 1.9]

# Probability and statistics
data = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(data.mean(), data.std())                      # 5.0, 2.0

# Calculus idea: slope tells us which way to move to reduce an error
def f(x): return (x - 3) ** 2                       # smallest at x = 3
x = 10.0
for _ in range(50):
    grad = 2 * (x - 3)                              # slope of f at x
    x -= 0.1 * grad                                 # step downhill
print(round(x, 3))                                  # ~3.0   (gradient descent!)
```

```figure
type: layers
caption: "A cosa serve ogni parte."
items:
  - label: "Algebra lineare"
    note: "Dati come vettori e matrici."
    icon: box
  - label: "Probabilità"
    note: "Incertezza e caso."
    icon: gear
  - label: "Statistica"
    note: "Media, dispersione, testare idee."
    icon: code
  - label: "Calcolo"
    note: "Pendenze che guidano l'apprendimento."
    icon: gear
```

```figure
type: flow
caption: "Discesa del gradiente."
items:
  - label: "Parti da qualsiasi punto"
    note: "Ipotesi casuale."
    icon: warning
  - label: "Misura l'errore"
    note: "Loss."
    icon: gear
  - label: "Trova la pendenza"
    note: "Gradiente."
    icon: code
  - label: "Scendi di un passo"
    note: "Ripeti finché è piccolo."
    icon: check
```

## Errori comuni

- Aspettare di padroneggiare tutta la matematica prima di scrivere codice.
- Memorizzare formule senza immaginarle.
- Ignorare le forme di vettori e matrici, una fonte comune di bug.

## Provalo tu stesso

Cambia il learning rate `0.1` nel ciclo in `1.1` e guarda perché i passi troppo grandi falliscono.
