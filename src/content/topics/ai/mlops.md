---
title: 'MLOps'
summary: 'MLOps brings DevOps habits to machine learning: versioned data, tracked experiments, automated pipelines, safe deployment and monitoring.'
resources:
  - type: docs
    title: 'MLOps principles'
    url: https://ml-ops.org/
  - type: docs
    title: 'PyTorch tutorials'
    url: https://pytorch.org/tutorials/
---

## A model is a product, not a file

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
caption: "The lifecycle."
items:
  - label: "Data"
    note: "Versioned and checked."
    icon: database
  - label: "Train"
    note: "Tracked experiments."
    icon: gear
  - label: "Deploy"
    note: "Container and API."
    icon: server
  - label: "Monitor"
    note: "Quality and drift."
    icon: warning
  - label: "Retrain"
    note: "When it gets worse."
    icon: check
```

```figure
type: compare
caption: "Notebook or pipeline?"
columns:
  - title: "Only a notebook"
    items:
      - "Hard to repeat"
      - "Unknown data and settings"
      - "Manual deployment"
  - title: "MLOps pipeline"
    items:
      - "Reproducible runs"
      - "Everything versioned"
      - "Automated, monitored deployment"
```

**Data drift** means the real inputs slowly change, so a once-good model gets worse without any code change.

## Common mistakes

- No record of which data and code produced a model.
- Deploying and never monitoring.
- Training with data that is not available at prediction time.

## Try it yourself

Track three training runs with MLflow, then compare their metrics in its web UI.
