---
title: "Sobreajuste"
summary: 'El sobreajuste es cuando un modelo memoriza los datos de entrenamiento y falla con datos nuevos. El subajuste es cuando es demasiado simple para aprender el patrón.'
---

## Memorizar no es aprender

```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.datasets import load_breast_cancer

X, y = load_breast_cancer(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.3, random_state=1)

for depth in [1, 3, 5, None]:                      # None = grow without limit
    m = DecisionTreeClassifier(max_depth=depth, random_state=1).fit(Xtr, ytr)
    print(depth, 'train', round(m.score(Xtr, ytr), 3), 'test', round(m.score(Xte, yte), 3))
# depth None: train 1.000, test ~0.92   <- memorized the training data (overfit)
# depth 1:    train ~0.92, test ~0.90   <- too simple (underfit)
# depth 3:    both high and close       <- a good balance

print(cross_val_score(DecisionTreeClassifier(max_depth=3), X, y, cv=5).mean())   # steadier estimate
```

```figure
type: compare
caption: "¿Subajuste o sobreajuste?"
columns:
  - title: "Subajuste"
    items:
      - "Demasiado simple"
      - "Malo en entrenamiento y en prueba"
      - "Solución: modelo o features más ricos"
  - title: "Sobreajuste"
    items:
      - "Demasiado flexible"
      - "Excelente en entrenamiento, peor en prueba"
      - "Solución: más datos, modelo más simple, regularización"
```

```figure
type: flow
caption: "Cómo detectarlo."
items:
  - label: "Divide los datos"
    note: "Entrenamiento, validación, prueba."
    icon: box
  - label: "Compara puntuaciones"
    note: "Entrenamiento frente a validación."
    icon: gear
  - label: "¿Gran brecha?"
    note: "Sobreajuste."
    icon: warning
  - label: "Ajusta"
    note: "Simplifica o añade datos."
    icon: check
```

Herramientas: **validación cruzada**, **regularización**, **dropout**, **parada temprana** y más datos.

## Errores comunes

- Ajustar muchas veces contra el conjunto de prueba, lo que sobreajusta a él en silencio.
- Celebrar un 100% de precisión en entrenamiento.
- Omitir un conjunto de validación.

## Pruébalo tú mismo

Grafica la puntuación de entrenamiento y prueba frente a `max_depth` y marca dónde la prueba deja de mejorar.
