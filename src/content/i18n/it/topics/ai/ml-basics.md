---
title: "Basi del machine learning"
summary: 'Il machine learning permette a un programma di imparare schemi da esempi invece di seguire regole scritte a mano.'
---

## Impara dagli esempi

Regole a mano: "se la mail contiene la parola premio, è spam". Machine learning: mostri migliaia di mail spam e normali e lasci che il modello trovi lo schema.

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
caption: "Il ciclo di apprendimento."
items:
  - label: "Dati"
    note: "Esempi con risposte."
    icon: database
  - label: "Addestra"
    note: "Il modello trova schemi."
    icon: gear
  - label: "Testa"
    note: "Su dati mai visti."
    icon: check
  - label: "Prevedi"
    note: "Usalo su casi nuovi."
    icon: globe
```

```figure
type: layers
caption: "Tipi principali."
items:
  - label: "Supervisionato"
    note: "Esempi con la risposta giusta."
    icon: check
  - label: "Non supervisionato"
    note: "Trova gruppi senza risposte."
    icon: box
  - label: "Per rinforzo"
    note: "Impara per ricompensa."
    icon: gear
```

## Errori comuni

- Testare sugli stessi dati usati per addestrare.
- Usare il ML quando basta una regola semplice.
- Credere che il modello sia giusto perché l'accuratezza sembra alta.

## Provalo tu stesso

Esegui il codice qui sopra, cambia `test_size` e guarda come si muove l'accuratezza.
