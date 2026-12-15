---
title: 'Data libraries'
summary: 'NumPy, pandas and matplotlib are the core of data work in Python: fast arrays, tables you can query, and charts.'
resources:
  - type: docs
    title: 'NumPy documentation'
    url: https://numpy.org/doc/stable/
  - type: docs
    title: 'pandas documentation'
    url: https://pandas.pydata.org/docs/
---

## The data trio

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
caption: "Who does what."
items:
  - label: "NumPy"
    note: "Fast arrays and math."
    icon: gear
  - label: "pandas"
    note: "Tables: filter, group, join."
    icon: database
  - label: "matplotlib"
    note: "Charts and plots."
    icon: browser
```

```figure
type: flow
caption: "A typical analysis."
items:
  - label: "Load"
    note: "read_csv."
    icon: file
  - label: "Clean"
    note: "dropna, types."
    icon: gear
  - label: "Summarize"
    note: "groupby, mean."
    icon: code
  - label: "Plot"
    note: "Make a chart."
    icon: check
```

- A **DataFrame** is a table. A **Series** is one column.
- Work on whole columns, not row by row. It is much faster.
- Always look at `head()`, `info()` and `describe()` first.

## Common mistakes

- Looping over rows with a `for` loop instead of using column operations.
- Changing a slice of a DataFrame and getting a warning. Use `.loc` or `.copy()`.
- Trusting the data without checking missing values.

## Try it yourself

Download a small CSV, find the top three groups by total, and save a bar chart.
