---
title: 'Python for AI'
summary: 'Python is the main language of AI because of its libraries: NumPy, pandas, scikit-learn, PyTorch, and notebooks for exploring.'
resources:
  - type: docs
    title: 'Python tutorial'
    url: https://docs.python.org/3/tutorial/
  - type: course
    title: 'Kaggle Learn'
    url: https://www.kaggle.com/learn
---

## Your toolbox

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
caption: "The stack."
items:
  - label: "NumPy"
    note: "Arrays and math."
    icon: code
  - label: "pandas"
    note: "Tables and cleaning."
    icon: database
  - label: "scikit-learn"
    note: "Classic ML."
    icon: gear
  - label: "PyTorch"
    note: "Deep learning."
    icon: gear
  - label: "Jupyter"
    note: "Notebooks to explore."
    icon: browser
```

```figure
type: flow
caption: "A typical project."
items:
  - label: "Explore in a notebook"
    note: "Look at the data."
    icon: browser
  - label: "Clean and prepare"
    note: "pandas."
    icon: gear
  - label: "Train a model"
    note: "scikit-learn or PyTorch."
    icon: code
  - label: "Move to scripts"
    note: "Reusable code."
    icon: file
```

## Common mistakes

- Installing everything globally instead of in a virtual environment.
- Leaving the notebook as the final product. Move stable code into modules.
- Not fixing random seeds, so results change on every run.

## Try it yourself

Create a venv, install the libraries, and reproduce the example with your own small data.
