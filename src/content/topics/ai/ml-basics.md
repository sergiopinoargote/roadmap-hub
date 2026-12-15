---
title: 'Machine learning basics'
summary: 'Machine learning lets a program learn patterns from examples instead of following rules you write by hand.'
resources:
  - type: course
    title: 'Machine Learning Specialization'
    url: https://www.coursera.org/learn/machine-learning
  - type: docs
    title: 'scikit-learn user guide'
    url: https://scikit-learn.org/stable/user_guide.html
---

## Learn from examples

Rules by hand: "if the email has the word prize, it is spam". Machine learning: show thousands of spam and normal emails and let the model find the pattern.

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
caption: "The learning cycle."
items:
  - label: "Data"
    note: "Examples with answers."
    icon: database
  - label: "Train"
    note: "Model finds patterns."
    icon: gear
  - label: "Test"
    note: "Try on unseen data."
    icon: check
  - label: "Predict"
    note: "Use it on new cases."
    icon: globe
```

```figure
type: layers
caption: "Main kinds."
items:
  - label: "Supervised"
    note: "Examples with the right answer."
    icon: check
  - label: "Unsupervised"
    note: "Find groups with no answers."
    icon: box
  - label: "Reinforcement"
    note: "Learn by reward."
    icon: gear
```

## Common mistakes

- Testing on the same data you trained on.
- Using ML when a simple rule works.
- Believing the model is right because the accuracy number looks high.

## Try it yourself

Run the code above, change `test_size`, and see how accuracy moves.
