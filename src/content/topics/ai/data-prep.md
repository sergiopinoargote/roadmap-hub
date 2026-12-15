---
title: 'Working with data'
summary: 'Models are only as good as their data. Most AI work is cleaning and preparing it: check, fix, split.'
resources:
  - type: docs
    title: 'NumPy documentation'
    url: https://numpy.org/doc/stable/
  - type: docs
    title: 'pandas documentation'
    url: https://pandas.pydata.org/docs/
---

## Garbage in, garbage out

```python
import pandas as pd
from sklearn.model_selection import train_test_split

df = pd.read_csv('customers.csv')
print(df.info());  print(df.isna().sum())          # 1. LOOK first: types and missing values

df = df.drop_duplicates()                          # 2. remove duplicates
df['age'] = df['age'].fillna(df['age'].median())   # 3. fill gaps (or drop rows)
df = df[(df['age'] > 0) & (df['age'] < 110)]       # 4. remove impossible values
df['country'] = df['country'].str.strip().str.lower()   # 5. make text consistent

# 6. SPLIT before any learning from data (avoid leakage)
train, test = train_test_split(df, test_size=0.2, random_state=42)

# 7. Compute things like the mean ONLY on train, then apply to test
mean_income = train['income'].mean()
train['income'] = train['income'].fillna(mean_income)
test['income']  = test['income'].fillna(mean_income)
```

```figure
type: flow
caption: "Preparation steps."
items:
  - label: "Look"
    note: "Types, gaps, ranges."
    icon: browser
  - label: "Clean"
    note: "Duplicates and errors."
    icon: gear
  - label: "Fill or drop"
    note: "Missing values."
    icon: box
  - label: "Split"
    note: "Train and test."
    icon: check
```

```figure
type: compare
caption: "Right and wrong order."
columns:
  - title: "Split first"
    items:
      - "Statistics from train only"
      - "Test data stays unseen"
      - "Honest results"
  - title: "Compute on all data first"
    items:
      - "Test information leaks into training"
      - "Scores look too good"
      - "Fails in real life"
```

## Common mistakes

- Data leakage: using test data, directly or through statistics, while preparing.
- Dropping many rows with missing values without checking why.
- Not looking at the data at all before training.

## Try it yourself

Take a messy CSV, list five problems in it, fix them in code, then split it.
