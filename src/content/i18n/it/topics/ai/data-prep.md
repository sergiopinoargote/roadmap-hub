---
title: "Lavorare con i dati"
summary: 'I modelli valgono quanto i loro dati. Gran parte del lavoro di IA è pulirli e prepararli: controllare, correggere, dividere.'
---

## Spazzatura dentro, spazzatura fuori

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
caption: "Passi di preparazione."
items:
  - label: "Guarda"
    note: "Tipi, buchi, intervalli."
    icon: browser
  - label: "Pulisci"
    note: "Duplicati ed errori."
    icon: gear
  - label: "Riempi o scarta"
    note: "Valori mancanti."
    icon: box
  - label: "Dividi"
    note: "Addestramento e test."
    icon: check
```

```figure
type: compare
caption: "Ordine giusto e sbagliato."
columns:
  - title: "Dividi prima"
    items:
      - "Statistiche solo dall'addestramento"
      - "I dati di test restano sconosciuti"
      - "Risultati onesti"
  - title: "Calcola prima su tutti i dati"
    items:
      - "Informazioni di test finiscono nell'addestramento"
      - "I punteggi sembrano troppo buoni"
      - "Fallisce nella vita reale"
```

## Errori comuni

- Data leakage: usare dati di test, direttamente o tramite statistiche, nella preparazione.
- Scartare molte righe con valori mancanti senza capire perché mancano.
- Non guardare affatto i dati prima di addestrare.

## Provalo tu stesso

Prendi un CSV disordinato, elenca cinque problemi, correggili nel codice e poi dividilo.
