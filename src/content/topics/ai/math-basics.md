---
title: 'Math foundations'
summary: 'You need only four ideas of math to understand ML: vectors and matrices, probability, statistics, and slopes (derivatives).'
resources:
  - type: course
    title: 'Neural networks (3Blue1Brown)'
    url: https://www.3blue1brown.com/topics/neural-networks
  - type: course
    title: 'Kaggle Learn'
    url: https://www.kaggle.com/learn
---

## Just enough math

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
caption: "What each part is for."
items:
  - label: "Linear algebra"
    note: "Data as vectors and matrices."
    icon: box
  - label: "Probability"
    note: "Uncertainty and chance."
    icon: gear
  - label: "Statistics"
    note: "Mean, spread, testing ideas."
    icon: code
  - label: "Calculus"
    note: "Slopes that guide learning."
    icon: gear
```

```figure
type: flow
caption: "Gradient descent."
items:
  - label: "Start anywhere"
    note: "Random guess."
    icon: warning
  - label: "Measure the error"
    note: "Loss."
    icon: gear
  - label: "Find the slope"
    note: "Gradient."
    icon: code
  - label: "Step downhill"
    note: "Repeat until small."
    icon: check
```

## Common mistakes

- Waiting to master all the math before writing any code.
- Memorizing formulas without picturing them.
- Ignoring the units and shapes of vectors and matrices, a common source of bugs.

## Try it yourself

Change the learning rate `0.1` in the loop to `1.1` and see why steps that are too big fail.
