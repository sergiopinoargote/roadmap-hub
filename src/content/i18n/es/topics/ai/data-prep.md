---
title: "Trabajar con datos"
summary: 'Los modelos son tan buenos como sus datos. Gran parte del trabajo de IA es limpiarlos y prepararlos: revisar, arreglar, dividir.'
---

## Basura entra, basura sale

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
caption: "Pasos de preparación."
items:
  - label: "Mirar"
    note: "Tipos, huecos, rangos."
    icon: browser
  - label: "Limpiar"
    note: "Duplicados y errores."
    icon: gear
  - label: "Rellenar o quitar"
    note: "Valores faltantes."
    icon: box
  - label: "Dividir"
    note: "Entrenamiento y prueba."
    icon: check
```

```figure
type: compare
caption: "Orden correcto e incorrecto."
columns:
  - title: "Dividir primero"
    items:
      - "Estadísticas solo del entrenamiento"
      - "Los datos de prueba siguen sin verse"
      - "Resultados honestos"
  - title: "Calcular con todos los datos primero"
    items:
      - "La información de prueba se filtra al entrenamiento"
      - "Las puntuaciones parecen demasiado buenas"
      - "Falla en la vida real"
```

## Errores comunes

- Fuga de datos: usar datos de prueba, directamente o por estadísticas, al preparar.
- Quitar muchas filas con valores faltantes sin ver por qué faltan.
- No mirar los datos en absoluto antes de entrenar.

## Pruébalo tú mismo

Toma un CSV desordenado, lista cinco problemas, arréglalos en código y luego divídelo.
