---
title: "Fundamentos del aprendizaje automático"
summary: 'El aprendizaje automático permite que un programa aprenda patrones de ejemplos en vez de seguir reglas escritas a mano.'
---

## Aprende de ejemplos

Reglas a mano: "si el correo tiene la palabra premio, es spam". Aprendizaje automático: muestra miles de correos spam y normales y deja que el modelo encuentre el patrón.

```python
# Machine learning in 5 lines (scikit-learn)
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)                      # features and answers
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = KNeighborsClassifier().fit(X_train, y_train)    # learn from examples
print(model.score(X_test, y_test))                      # accuracy on NEW data, e.g. 0.97
print(model.predict([[5.1, 3.5, 1.4, 0.2]]))            # predict one flower
```

```figure
type: flow
caption: "El ciclo de aprendizaje."
items:
  - label: "Datos"
    note: "Ejemplos con respuestas."
    icon: database
  - label: "Entrenar"
    note: "El modelo halla patrones."
    icon: gear
  - label: "Probar"
    note: "Con datos que no vio."
    icon: check
  - label: "Predecir"
    note: "Úsalo en casos nuevos."
    icon: globe
```

```figure
type: layers
caption: "Tipos principales."
items:
  - label: "Supervisado"
    note: "Ejemplos con la respuesta correcta."
    icon: check
  - label: "No supervisado"
    note: "Hallar grupos sin respuestas."
    icon: box
  - label: "Por refuerzo"
    note: "Aprende por recompensa."
    icon: gear
```

## Errores comunes

- Probar con los mismos datos con que entrenaste.
- Usar ML cuando una regla simple basta.
- Creer que el modelo acierta porque la precisión parece alta.

## Pruébalo tú mismo

Ejecuta el código de arriba, cambia `test_size` y mira cómo se mueve la precisión.
