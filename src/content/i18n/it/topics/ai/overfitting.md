---
title: "Overfitting"
summary: 'L''overfitting è quando un modello memorizza i dati di addestramento e fallisce sui dati nuovi. L''underfitting è quando è troppo semplice per imparare lo schema.'
---

## Memorizzare non è imparare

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
caption: "Underfitting o overfitting?"
columns:
  - title: "Underfitting"
    items:
      - "Troppo semplice"
      - "Male su addestramento e su test"
      - "Soluzione: modello o feature più ricchi"
  - title: "Overfitting"
    items:
      - "Troppo flessibile"
      - "Ottimo su addestramento, peggio su test"
      - "Soluzione: più dati, modello più semplice, regolarizzazione"
```

```figure
type: flow
caption: "Come accorgersene."
items:
  - label: "Dividi i dati"
    note: "Addestramento, validazione, test."
    icon: box
  - label: "Confronta i punteggi"
    note: "Addestramento contro validazione."
    icon: gear
  - label: "Grande divario?"
    note: "Overfitting."
    icon: warning
  - label: "Regola"
    note: "Semplifica o aggiungi dati."
    icon: check
```

Strumenti: **cross-validation**, **regolarizzazione**, **dropout**, **early stopping** e più dati.

## Errori comuni

- Regolare molte volte contro il test set, il che lo overfitta in silenzio.
- Festeggiare il 100% di accuratezza sull'addestramento.
- Saltare il set di validazione.

## Provalo tu stesso

Traccia il punteggio di addestramento e test contro `max_depth` e segna dove il test smette di migliorare.
