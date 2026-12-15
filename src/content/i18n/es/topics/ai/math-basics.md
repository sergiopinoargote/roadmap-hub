---
title: "Fundamentos de matemáticas"
summary: 'Necesitas solo cuatro ideas de matemáticas para entender ML: vectores y matrices, probabilidad, estadística y pendientes (derivadas).'
---

## Justo la matemática necesaria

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
caption: "Para qué sirve cada parte."
items:
  - label: "Álgebra lineal"
    note: "Datos como vectores y matrices."
    icon: box
  - label: "Probabilidad"
    note: "Incertidumbre y azar."
    icon: gear
  - label: "Estadística"
    note: "Media, dispersión, probar ideas."
    icon: code
  - label: "Cálculo"
    note: "Pendientes que guían el aprendizaje."
    icon: gear
```

```figure
type: flow
caption: "Descenso de gradiente."
items:
  - label: "Empieza en cualquier punto"
    note: "Suposición al azar."
    icon: warning
  - label: "Mide el error"
    note: "Pérdida."
    icon: gear
  - label: "Halla la pendiente"
    note: "Gradiente."
    icon: code
  - label: "Baja un paso"
    note: "Repite hasta que sea pequeño."
    icon: check
```

## Errores comunes

- Esperar a dominar toda la matemática antes de escribir código.
- Memorizar fórmulas sin imaginarlas.
- Ignorar las formas de vectores y matrices, una fuente común de errores.

## Pruébalo tú mismo

Cambia la tasa de aprendizaje `0.1` del bucle por `1.1` y mira por qué fallan los pasos demasiado grandes.
