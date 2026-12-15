---
title: "MLOps"
summary: 'MLOps porta le abitudini del DevOps nel machine learning: dati versionati, esperimenti tracciati, pipeline automatiche, rilascio sicuro e monitoraggio.'
---

## Un modello è un prodotto, non un file

```text
MLOps: from notebook to a model that keeps working

1. DATA        versioned datasets (DVC, lakeFS), checks for schema and quality
2. EXPERIMENTS track every run: code version, data version, parameters, metrics
               (MLflow, Weights & Biases)
3. PIPELINE    repeatable steps: prepare -> train -> evaluate -> register the model
4. DEPLOY      package in a container, serve behind an API, roll out gradually (canary)
5. MONITOR     latency, errors, cost, and DATA DRIFT (inputs change over time)
6. RETRAIN     trigger on drift or on schedule; test the new model before replacing

Minimal tracking example
  import mlflow
  with mlflow.start_run():
      mlflow.log_param('max_depth', 5)
      mlflow.log_metric('f1', 0.87)
      mlflow.sklearn.log_model(model, 'model')

Questions to ask for every model
  Can I reproduce it?  Who can roll it back?  How will I know when it gets worse?
```

```figure
type: flow
caption: "Il ciclo di vita."
items:
  - label: "Dati"
    note: "Versionati e controllati."
    icon: database
  - label: "Addestra"
    note: "Esperimenti tracciati."
    icon: gear
  - label: "Rilascia"
    note: "Container e API."
    icon: server
  - label: "Monitora"
    note: "Qualità e drift."
    icon: warning
  - label: "Riaddestra"
    note: "Quando peggiora."
    icon: check
```

```figure
type: compare
caption: "Notebook o pipeline?"
columns:
  - title: "Solo un notebook"
    items:
      - "Difficile da ripetere"
      - "Dati e impostazioni ignoti"
      - "Rilascio manuale"
  - title: "Pipeline MLOps"
    items:
      - "Esecuzioni riproducibili"
      - "Tutto versionato"
      - "Rilascio automatico e monitorato"
```

Il **data drift** significa che gli input reali cambiano lentamente, così un modello un tempo buono peggiora senza alcuna modifica al codice.

## Errori comuni

- Nessuna traccia di quali dati e codice hanno prodotto un modello.
- Rilasciare e non monitorare mai.
- Addestrare con dati non disponibili al momento della previsione.

## Provalo tu stesso

Traccia tre esecuzioni di addestramento con MLflow, poi confronta le metriche nella sua interfaccia web.
