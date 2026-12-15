---
title: "Ingeniería de características"
summary: 'Las features son las entradas que ve el modelo. Buenas features, como números escalados y categorías codificadas, suelen importar más que un modelo más sofisticado.'
---

## Dale buenas entradas al modelo

```python
import pandas as pd
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

df = pd.DataFrame({
  'age': [25, 40, 31], 'income': [30000, 90000, 52000],
  'city': ['Madrid', 'Milan', 'Madrid'], 'signup': pd.to_datetime(['2024-01-10', '2023-06-02', '2024-03-15'])})

# New useful features from raw columns
df['signup_month'] = df['signup'].dt.month
df['income_per_year_of_age'] = df['income'] / df['age']

prep = ColumnTransformer([
  ('num', StandardScaler(), ['age', 'income', 'income_per_year_of_age']),   # same scale
  ('cat', OneHotEncoder(handle_unknown='ignore'), ['city']),                # text -> 0/1 columns
])
model = Pipeline([('prep', prep), ('clf', LogisticRegression())])
# model.fit(X_train, y_train)  -> the pipeline repeats the SAME steps on new data
```

```figure
type: layers
caption: "Transformaciones comunes."
items:
  - label: "Escalado"
    note: "Pon los números en escalas parecidas."
    icon: gear
  - label: "Codificación"
    note: "Convierte categorías en números."
    icon: code
  - label: "Partes de fechas"
    note: "Mes, día de la semana, edad."
    icon: file
  - label: "Nuevas combinaciones"
    note: "Ratios y conteos."
    icon: box
```

```figure
type: compare
caption: "¿Por qué un Pipeline?"
columns:
  - title: "Pasos manuales"
    items:
      - "Fácil olvidar uno"
      - "Entrenamiento y producción pueden diferir"
      - "Las fugas son probables"
  - title: "Pipeline"
    items:
      - "Mismos pasos en todas partes"
      - "Ajuste solo con entrenamiento"
      - "Un objeto que guardar"
```

## Errores comunes

- Ajustar el escalador con todos los datos, incluido el conjunto de prueba.
- Convertir categorías en números como 1, 2, 3, lo que sugiere un orden falso.
- Añadir features que contienen la respuesta misma (fuga).

## Pruébalo tú mismo

Añade una feature nueva a un dataset y comprueba si mejora la puntuación en el conjunto de prueba.
