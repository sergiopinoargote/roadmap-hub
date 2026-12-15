---
title: "Valutare i modelli"
summary: 'La valutazione misura quanto bene funziona davvero un modello su dati mai visti. Scegli la metrica che corrisponde al costo di ogni tipo di errore.'
---

## Scegli il numero giusto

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
caption: "Metriche di classificazione."
items:
  - label: "Accuratezza"
    note: "Quota di risposte corrette."
    icon: check
  - label: "Precisione"
    note: "Tra quelli segnalati, quanti sono giusti."
    icon: gear
  - label: "Recall"
    note: "Tra i casi reali, quanti trovati."
    icon: gear
  - label: "F1"
    note: "Equilibrio tra precisione e recall."
    icon: gear
```

```figure
type: compare
caption: "Quale errore costa di più?"
columns:
  - title: "Falso allarme (precisione bassa)"
    items:
      - "Una buona mail finisce nello spam"
      - "Fastidioso, si può correggere"
      - "Aumenta la precisione"
  - title: "Caso mancato (recall basso)"
    items:
      - "Una malattia reale non rilevata"
      - "Pericoloso"
      - "Aumenta il recall"
```

## Errori comuni

- Usare l'accuratezza su dati sbilanciati.
- Riportare il punteggio del set di addestramento.
- Non confrontare mai con una baseline semplice.

## Provalo tu stesso

Crea un modello che prevede sempre la classe maggioritaria e guarda quanto sembra buona la sua accuratezza.
