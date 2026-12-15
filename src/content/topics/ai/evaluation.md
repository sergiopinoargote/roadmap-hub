---
title: 'Evaluating models'
summary: 'Evaluation measures how well a model really works on data it has not seen. Choose the metric that matches the cost of each kind of mistake.'
resources:
  - type: docs
    title: 'Model evaluation'
    url: https://scikit-learn.org/stable/modules/model_evaluation.html
  - type: course
    title: 'Machine Learning Specialization'
    url: https://www.coursera.org/learn/machine-learning
---

## Pick the right number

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
caption: "Classification metrics."
items:
  - label: "Accuracy"
    note: "Share of correct answers."
    icon: check
  - label: "Precision"
    note: "Of flagged items, how many are right."
    icon: gear
  - label: "Recall"
    note: "Of real cases, how many found."
    icon: gear
  - label: "F1"
    note: "Balance of precision and recall."
    icon: gear
```

```figure
type: compare
caption: "Which mistake costs more?"
columns:
  - title: "False alarm (low precision)"
    items:
      - "Good email goes to spam"
      - "Annoying, can be fixed"
      - "Raise precision"
  - title: "Missed case (low recall)"
    items:
      - "Real disease not detected"
      - "Dangerous"
      - "Raise recall"
```

## Common mistakes

- Using accuracy on unbalanced data.
- Reporting the score from the training set.
- Never comparing with a simple baseline.

## Try it yourself

Build a model that always predicts the majority class and see how good its accuracy looks.
