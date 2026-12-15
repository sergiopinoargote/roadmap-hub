---
title: "Feature engineering"
summary: 'Le feature sono gli input che il modello vede. Buone feature, come numeri scalati e categorie codificate, contano spesso più di un modello più sofisticato.'
---

## Dai al modello buoni input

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
caption: "Trasformazioni comuni."
items:
  - label: "Scalatura"
    note: "Porta i numeri su scale simili."
    icon: gear
  - label: "Codifica"
    note: "Trasforma le categorie in numeri."
    icon: code
  - label: "Parti di date"
    note: "Mese, giorno della settimana, età."
    icon: file
  - label: "Nuove combinazioni"
    note: "Rapporti e conteggi."
    icon: box
```

```figure
type: compare
caption: "Perché una Pipeline?"
columns:
  - title: "Passi manuali"
    items:
      - "Facile dimenticarne uno"
      - "Addestramento e produzione possono differire"
      - "Le fughe sono probabili"
  - title: "Pipeline"
    items:
      - "Stessi passi ovunque"
      - "Fit solo sull'addestramento"
      - "Un solo oggetto da salvare"
```

## Errori comuni

- Fare il fit dello scaler su tutti i dati, incluso il test set.
- Trasformare le categorie in numeri come 1, 2, 3, il che suggerisce un falso ordine.
- Aggiungere feature che contengono la risposta stessa (leakage).

## Provalo tu stesso

Aggiungi una nuova feature a un dataset e controlla se il punteggio migliora sul test set.
