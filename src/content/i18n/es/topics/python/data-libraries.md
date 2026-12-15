---
title: "Bibliotecas de datos"
summary: 'NumPy, pandas y matplotlib son el núcleo del trabajo con datos en Python: arrays rápidos, tablas que puedes consultar y gráficos.'
---

## El trío de datos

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
caption: "Quién hace qué."
items:
  - label: "NumPy"
    note: "Arrays rápidos y matemáticas."
    icon: gear
  - label: "pandas"
    note: "Tablas: filtrar, agrupar, unir."
    icon: database
  - label: "matplotlib"
    note: "Gráficos y diagramas."
    icon: browser
```

```figure
type: flow
caption: "Un análisis típico."
items:
  - label: "Cargar"
    note: "read_csv."
    icon: file
  - label: "Limpiar"
    note: "dropna, tipos."
    icon: gear
  - label: "Resumir"
    note: "groupby, mean."
    icon: code
  - label: "Graficar"
    note: "Crea un gráfico."
    icon: check
```

- Un **DataFrame** es una tabla. Una **Series** es una columna.
- Trabaja con columnas enteras, no fila a fila. Es mucho más rápido.
- Mira siempre `head()`, `info()` y `describe()` primero.

## Errores comunes

- Recorrer filas con un bucle `for` en vez de usar operaciones de columna.
- Cambiar un trozo de un DataFrame y recibir un aviso. Usa `.loc` o `.copy()`.
- Confiar en los datos sin comprobar valores ausentes.

## Pruébalo tú mismo

Descarga un CSV pequeño, encuentra los tres grupos con mayor total y guarda un gráfico de barras.
