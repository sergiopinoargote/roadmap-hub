---
title: 'Feature engineering'
summary: 'Features are the inputs a model sees. Good features, such as scaled numbers and encoded categories, often matter more than a fancier model.'
resources:
  - type: docs
    title: 'Preprocessing data'
    url: https://scikit-learn.org/stable/modules/preprocessing.html
  - type: course
    title: 'Kaggle Learn'
    url: https://www.kaggle.com/learn
---

## Give the model good inputs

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
caption: "Common transformations."
items:
  - label: "Scaling"
    note: "Put numbers on similar scales."
    icon: gear
  - label: "Encoding"
    note: "Turn categories into numbers."
    icon: code
  - label: "Date parts"
    note: "Month, weekday, age."
    icon: file
  - label: "New combinations"
    note: "Ratios and counts."
    icon: box
```

```figure
type: compare
caption: "Why a Pipeline?"
columns:
  - title: "Manual steps"
    items:
      - "Easy to forget one"
      - "Train and production can differ"
      - "Leaks are likely"
  - title: "Pipeline"
    items:
      - "Same steps everywhere"
      - "Fit on train only"
      - "One object to save"
```

## Common mistakes

- Fitting the scaler on all data, including the test set.
- Turning categories into numbers like 1, 2, 3, which suggests a false order.
- Adding features that include the answer itself (leakage).

## Try it yourself

Add one new feature to a dataset and check whether the model score improves on the test set.
