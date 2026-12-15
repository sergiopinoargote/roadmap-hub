---
title: "Python para IA"
summary: 'Python es el lenguaje principal de la IA por sus librerías: NumPy, pandas, scikit-learn, PyTorch y notebooks para explorar.'
---

## Tu caja de herramientas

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
caption: "El stack."
items:
  - label: "NumPy"
    note: "Arrays y matemáticas."
    icon: code
  - label: "pandas"
    note: "Tablas y limpieza."
    icon: database
  - label: "scikit-learn"
    note: "ML clásico."
    icon: gear
  - label: "PyTorch"
    note: "Deep learning."
    icon: gear
  - label: "Jupyter"
    note: "Notebooks para explorar."
    icon: browser
```

```figure
type: flow
caption: "Un proyecto típico."
items:
  - label: "Explora en un notebook"
    note: "Mira los datos."
    icon: browser
  - label: "Limpia y prepara"
    note: "pandas."
    icon: gear
  - label: "Entrena un modelo"
    note: "scikit-learn o PyTorch."
    icon: code
  - label: "Pasa a scripts"
    note: "Código reutilizable."
    icon: file
```

## Errores comunes

- Instalar todo de forma global en vez de en un entorno virtual.
- Dejar el notebook como producto final. Mueve el código estable a módulos.
- No fijar las semillas aleatorias, y que los resultados cambien en cada ejecución.

## Pruébalo tú mismo

Crea un venv, instala las librerías y reproduce el ejemplo con tus propios datos pequeños.
