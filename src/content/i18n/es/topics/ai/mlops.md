---
title: "MLOps"
summary: 'MLOps lleva los hábitos de DevOps al aprendizaje automático: datos versionados, experimentos registrados, pipelines automáticos, despliegue seguro y monitoreo.'
---

## Un modelo es un producto, no un archivo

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
caption: "El ciclo de vida."
items:
  - label: "Datos"
    note: "Versionados y revisados."
    icon: database
  - label: "Entrenar"
    note: "Experimentos registrados."
    icon: gear
  - label: "Desplegar"
    note: "Contenedor y API."
    icon: server
  - label: "Monitorear"
    note: "Calidad y deriva."
    icon: warning
  - label: "Reentrenar"
    note: "Cuando empeora."
    icon: check
```

```figure
type: compare
caption: "¿Notebook o pipeline?"
columns:
  - title: "Solo un notebook"
    items:
      - "Difícil de repetir"
      - "Datos y ajustes desconocidos"
      - "Despliegue manual"
  - title: "Pipeline de MLOps"
    items:
      - "Ejecuciones reproducibles"
      - "Todo versionado"
      - "Despliegue automático y monitoreado"
```

La **deriva de datos** significa que las entradas reales cambian poco a poco, y un modelo que era bueno empeora sin cambiar el código.

## Errores comunes

- No registrar qué datos y código produjeron un modelo.
- Desplegar y no monitorear nunca.
- Entrenar con datos que no están disponibles al momento de predecir.

## Pruébalo tú mismo

Registra tres ejecuciones de entrenamiento con MLflow y compara sus métricas en su interfaz web.
