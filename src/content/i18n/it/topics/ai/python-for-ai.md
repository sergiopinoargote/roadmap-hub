---
title: "Python per l'IA"
summary: 'Python è il linguaggio principale dell''IA grazie alle sue librerie: NumPy, pandas, scikit-learn, PyTorch e notebook per esplorare.'
---

## La tua cassetta degli attrezzi

```python
# The AI toolbox in Python
import numpy as np                # fast arrays and math
import pandas as pd               # tables and data cleaning
import matplotlib.pyplot as plt   # charts
from sklearn.linear_model import LinearRegression   # classic ML
# import torch                    # deep learning (separate lesson)

# Always: a virtual environment per project
#   python -m venv .venv && source .venv/bin/activate
#   pip install numpy pandas matplotlib scikit-learn jupyter

df = pd.DataFrame({'hours': [1, 2, 3, 4, 5], 'score': [52, 58, 65, 71, 78]})
model = LinearRegression().fit(df[['hours']], df['score'])
print(model.predict(pd.DataFrame({'hours': [6]})))     # about 84

df.plot(x='hours', y='score', kind='scatter');  plt.show()

# Work in a Jupyter notebook to explore step by step:  jupyter lab
# Use a GPU in the cloud (Colab, Kaggle) for deep learning
```

```figure
type: layers
caption: "Lo stack."
items:
  - label: "NumPy"
    note: "Array e matematica."
    icon: code
  - label: "pandas"
    note: "Tabelle e pulizia."
    icon: database
  - label: "scikit-learn"
    note: "ML classico."
    icon: gear
  - label: "PyTorch"
    note: "Deep learning."
    icon: gear
  - label: "Jupyter"
    note: "Notebook per esplorare."
    icon: browser
```

```figure
type: flow
caption: "Un progetto tipico."
items:
  - label: "Esplora in un notebook"
    note: "Guarda i dati."
    icon: browser
  - label: "Pulisci e prepara"
    note: "pandas."
    icon: gear
  - label: "Addestra un modello"
    note: "scikit-learn o PyTorch."
    icon: code
  - label: "Passa agli script"
    note: "Codice riutilizzabile."
    icon: file
```

## Errori comuni

- Installare tutto globalmente invece che in un ambiente virtuale.
- Lasciare il notebook come prodotto finale. Sposta il codice stabile in moduli.
- Non fissare i seed casuali, così i risultati cambiano a ogni esecuzione.

## Provalo tu stesso

Crea un venv, installa le librerie e riproduci l'esempio con i tuoi piccoli dati.
