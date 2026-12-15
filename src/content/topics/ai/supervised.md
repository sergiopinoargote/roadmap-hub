---
title: 'Supervised learning'
summary: 'Supervised learning trains on examples that include the right answer. Classification predicts a category; regression predicts a number.'
resources:
  - type: docs
    title: 'scikit-learn user guide'
    url: https://scikit-learn.org/stable/user_guide.html
  - type: course
    title: 'Kaggle Learn'
    url: https://www.kaggle.com/learn
---

## Learn with an answer key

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
caption: "Classification or regression?"
columns:
  - title: "Classification"
    items:
      - "Predicts a category"
      - "Spam or not, disease or not"
      - "Measured with accuracy, precision, recall"
  - title: "Regression"
    items:
      - "Predicts a number"
      - "House price, demand"
      - "Measured with error such as MAE"
```

```figure
type: layers
caption: "Common models."
items:
  - label: "Linear and logistic"
    note: "Simple, fast, easy to explain."
    icon: gear
  - label: "Decision trees and forests"
    note: "Strong on tables."
    icon: box
  - label: "Gradient boosting"
    note: "Often best on tabular data."
    icon: gear
  - label: "Neural networks"
    note: "Images, text, audio."
    icon: code
```

## Common mistakes

- Starting with a huge model before trying a simple baseline.
- Using accuracy only when classes are very unbalanced.
- Forgetting to compare against a naive guess.

## Try it yourself

Train a simple model and a random forest on the same data, and compare them on the test set.
