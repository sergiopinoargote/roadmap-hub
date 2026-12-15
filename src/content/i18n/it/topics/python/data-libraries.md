---
title: "Librerie per i dati"
summary: 'NumPy, pandas e matplotlib sono il nucleo del lavoro sui dati in Python: array veloci, tabelle interrogabili e grafici.'
---

## Il trio dei dati

```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv('sales.csv')            # table with columns: date, region, amount
print(df.head())                         # first rows
print(df.describe())                     # count, mean, min, max

df['date'] = pd.to_datetime(df['date'])
df = df.dropna(subset=['amount'])        # remove rows with missing amount

by_region = df.groupby('region')['amount'].sum().sort_values(ascending=False)
print(by_region)

by_region.plot(kind='bar', title='Sales by region')
plt.tight_layout()
plt.savefig('sales.png')

import numpy as np
a = np.array([1, 2, 3, 4])
print(a * 2, a.mean())                   # works on all items at once
```

```figure
type: layers
caption: "Chi fa cosa."
items:
  - label: "NumPy"
    note: "Array veloci e matematica."
    icon: gear
  - label: "pandas"
    note: "Tabelle: filtrare, raggruppare, unire."
    icon: database
  - label: "matplotlib"
    note: "Grafici e diagrammi."
    icon: browser
```

```figure
type: flow
caption: "Un'analisi tipica."
items:
  - label: "Carica"
    note: "read_csv."
    icon: file
  - label: "Pulisci"
    note: "dropna, tipi."
    icon: gear
  - label: "Riassumi"
    note: "groupby, mean."
    icon: code
  - label: "Grafico"
    note: "Crea un grafico."
    icon: check
```

- Un **DataFrame** è una tabella. Una **Series** è una colonna.
- Lavora su colonne intere, non riga per riga. È molto più veloce.
- Guarda sempre prima `head()`, `info()` e `describe()`.

## Errori comuni

- Scorrere le righe con un ciclo `for` invece di usare operazioni sulle colonne.
- Modificare una porzione di un DataFrame e ricevere un avviso. Usa `.loc` o `.copy()`.
- Fidarsi dei dati senza controllare i valori mancanti.

## Provalo tu stesso

Scarica un piccolo CSV, trova i tre gruppi con il totale maggiore e salva un grafico a barre.
