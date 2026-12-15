---
title: "Apprendimento supervisionato"
summary: 'L''apprendimento supervisionato si addestra su esempi che includono la risposta giusta. La classificazione prevede una categoria; la regressione prevede un numero.'
---

## Impara con una chiave di risposte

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
caption: "Classificazione o regressione?"
columns:
  - title: "Classificazione"
    items:
      - "Prevede una categoria"
      - "Spam o no, malattia o no"
      - "Si misura con accuratezza, precisione, recall"
  - title: "Regressione"
    items:
      - "Prevede un numero"
      - "Prezzo di una casa, domanda"
      - "Si misura con errore come MAE"
```

```figure
type: layers
caption: "Modelli comuni."
items:
  - label: "Lineare e logistico"
    note: "Semplici, veloci, facili da spiegare."
    icon: gear
  - label: "Alberi e foreste"
    note: "Forti sulle tabelle."
    icon: box
  - label: "Gradient boosting"
    note: "Spesso il migliore sui dati tabellari."
    icon: gear
  - label: "Reti neurali"
    note: "Immagini, testo, audio."
    icon: code
```

## Errori comuni

- Partire con un modello enorme prima di provare una baseline semplice.
- Usare solo l'accuratezza quando le classi sono molto sbilanciate.
- Dimenticare di confrontarsi con un'ipotesi ingenua.

## Provalo tu stesso

Addestra un modello semplice e una random forest sugli stessi dati e confrontali sul test set.
