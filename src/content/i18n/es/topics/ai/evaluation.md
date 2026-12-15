---
title: "Evaluar modelos"
summary: 'La evaluación mide qué tan bien funciona realmente un modelo con datos que no ha visto. Elige la métrica que corresponda al costo de cada tipo de error.'
---

## Elige el número correcto

```python
from sklearn.metrics import (accuracy_score, precision_score, recall_score,
                             f1_score, confusion_matrix, mean_absolute_error)

# Imagine: 1000 emails, 10 are spam. A model that says "not spam" for all:
#   accuracy = 99%  ... and catches 0 spam. Accuracy alone lies here.

y_true = [1, 0, 0, 1, 0, 1, 0, 0]
y_pred = [1, 0, 1, 1, 0, 0, 0, 0]

print(confusion_matrix(y_true, y_pred))      # [[4 1] [1 2]] : TN FP / FN TP
print('precision', precision_score(y_true, y_pred))   # of flagged, how many were right? 0.67
print('recall   ', recall_score(y_true, y_pred))      # of real spam, how many found?   0.67
print('f1       ', f1_score(y_true, y_pred))          # balance of both

# Regression: error in the units you care about
print(mean_absolute_error([100, 200], [110, 180]))     # 15.0 dollars off on average
```

```figure
type: layers
caption: "Métricas de clasificación."
items:
  - label: "Exactitud"
    note: "Proporción de aciertos."
    icon: check
  - label: "Precisión"
    note: "De lo marcado, cuánto es correcto."
    icon: gear
  - label: "Recall"
    note: "De los casos reales, cuántos se encontraron."
    icon: gear
  - label: "F1"
    note: "Equilibrio entre precisión y recall."
    icon: gear
```

```figure
type: compare
caption: "¿Qué error cuesta más?"
columns:
  - title: "Falsa alarma (precisión baja)"
    items:
      - "Un buen correo va a spam"
      - "Molesto, se puede arreglar"
      - "Sube la precisión"
  - title: "Caso perdido (recall bajo)"
    items:
      - "Una enfermedad real no se detecta"
      - "Peligroso"
      - "Sube el recall"
```

## Errores comunes

- Usar exactitud con datos desbalanceados.
- Informar la puntuación del conjunto de entrenamiento.
- No comparar nunca con una línea base simple.

## Pruébalo tú mismo

Crea un modelo que siempre prediga la clase mayoritaria y mira qué buena parece su exactitud.
