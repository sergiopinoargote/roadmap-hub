---
title: "Aprendizaje supervisado"
summary: 'El aprendizaje supervisado entrena con ejemplos que incluyen la respuesta correcta. La clasificación predice una categoría; la regresión predice un número.'
---

## Aprende con una hoja de respuestas

```python
from sklearn.datasets import load_breast_cancer, fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import accuracy_score, mean_absolute_error

# CLASSIFICATION: predict a category (yes/no, spam/ham, cat/dog)
X, y = load_breast_cancer(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
clf = RandomForestClassifier(random_state=0).fit(Xtr, ytr)
print('accuracy', accuracy_score(yte, clf.predict(Xte)))

# REGRESSION: predict a number (price, temperature, time)
X, y = fetch_california_housing(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
reg = RandomForestRegressor(n_estimators=50, random_state=0).fit(Xtr, ytr)
print('mean error', mean_absolute_error(yte, reg.predict(Xte)))
```

```figure
type: compare
caption: "¿Clasificación o regresión?"
columns:
  - title: "Clasificación"
    items:
      - "Predice una categoría"
      - "Spam o no, enfermedad o no"
      - "Se mide con exactitud, precisión, recall"
  - title: "Regresión"
    items:
      - "Predice un número"
      - "Precio de una casa, demanda"
      - "Se mide con error como MAE"
```

```figure
type: layers
caption: "Modelos comunes."
items:
  - label: "Lineal y logístico"
    note: "Simples, rápidos, fáciles de explicar."
    icon: gear
  - label: "Árboles y bosques"
    note: "Fuertes con tablas."
    icon: box
  - label: "Gradient boosting"
    note: "A menudo lo mejor en datos tabulares."
    icon: gear
  - label: "Redes neuronales"
    note: "Imágenes, texto, audio."
    icon: code
```

## Errores comunes

- Empezar con un modelo enorme antes de probar una línea base simple.
- Usar solo exactitud cuando las clases están muy desbalanceadas.
- Olvidar compararse con una suposición ingenua.

## Pruébalo tú mismo

Entrena un modelo simple y un random forest con los mismos datos y compáralos en el conjunto de prueba.
