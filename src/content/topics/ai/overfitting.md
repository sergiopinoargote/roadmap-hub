---
title: 'Overfitting'
summary: 'Overfitting is when a model memorizes the training data and fails on new data. Underfitting is when it is too simple to learn the pattern.'
resources:
  - type: docs
    title: 'Underfitting vs overfitting'
    url: https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html
  - type: course
    title: 'Machine Learning Specialization'
    url: https://www.coursera.org/learn/machine-learning
---

## Memorizing is not learning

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
caption: "Underfit or overfit?"
columns:
  - title: "Underfitting"
    items:
      - "Too simple"
      - "Bad on train and on test"
      - "Fix: richer model or features"
  - title: "Overfitting"
    items:
      - "Too flexible"
      - "Great on train, worse on test"
      - "Fix: more data, simpler model, regularization"
```

```figure
type: flow
caption: "How to catch it."
items:
  - label: "Split the data"
    note: "Train, validation, test."
    icon: box
  - label: "Compare scores"
    note: "Train against validation."
    icon: gear
  - label: "Big gap?"
    note: "Overfitting."
    icon: warning
  - label: "Adjust"
    note: "Simplify or add data."
    icon: check
```

Tools: **cross-validation**, **regularization**, **dropout**, **early stopping**, and more data.

## Common mistakes

- Tuning many times against the test set, which quietly overfits to it.
- Celebrating 100% training accuracy.
- Skipping a validation set.

## Try it yourself

Plot train and test score against `max_depth` and mark where the test score stops improving.
