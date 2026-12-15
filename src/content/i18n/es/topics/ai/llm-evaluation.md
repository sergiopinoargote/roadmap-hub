---
title: "Evaluar aplicaciones con LLM"
summary: 'La salida de un LLM no está garantizada, así que la pruebas. Crea un conjunto de casos reales, ejecútalo en cada cambio y mide en vez de confiar en unas pocas demos buenas.'
---

## Pruebas para software no determinista

```python
# A small evaluation harness for an LLM feature
cases = [
  {"input": "Order 4412 arrived broken", "expect": {"urgency": "high", "order": "4412"}},
  {"input": "Thanks, all good!",           "expect": {"urgency": "low",  "order": None}},
  # ... 50-200 real cases, including hard and weird ones
]

def run(cases, model_call):
    passed = 0
    for c in cases:
        out = model_call(c["input"])                 # your prompt + model
        ok = out.get("urgency") == c["expect"]["urgency"] and out.get("order") == c["expect"]["order"]
        passed += ok
        if not ok: print("FAIL", c["input"], out)
    print(f"{passed}/{len(cases)} passed")

# Kinds of checks
#  - exact / structure checks (JSON valid, field values)   <- cheapest, use first
#  - reference answers with similarity or rubric scoring
#  - LLM-as-judge with a clear rubric (calibrate it against human labels)
#  - human review of a sample
# Run it on every prompt or model change, like a unit test suite.
```

```figure
type: flow
caption: "Ciclo de evaluación."
items:
  - label: "Reúne casos reales"
    note: "Incluye los difíciles."
    icon: database
  - label: "Define comprobaciones"
    note: "Código, rúbrica, juez."
    icon: check
  - label: "Ejecuta en cada cambio"
    note: "Prompt, modelo, datos."
    icon: terminal
  - label: "Compara puntuaciones"
    note: "¿Mejor o peor?"
    icon: gear
```

```figure
type: layers
caption: "Tipos de comprobaciones."
items:
  - label: "Exactas y de estructura"
    note: "JSON válido, campos correctos."
    icon: code
  - label: "Con referencia"
    note: "Compara con una respuesta conocida."
    icon: file
  - label: "LLM como juez"
    note: "Puntuación con rúbrica."
    icon: gear
  - label: "Revisión humana"
    note: "Muestra y etiqueta."
    icon: user
```

## Errores comunes

- Juzgar la calidad con tres prompts de demo.
- Probar solo ejemplos fáciles.
- Confiar en un juez LLM sin comprobarlo con etiquetas humanas.

## Pruébalo tú mismo

Escribe 20 casos de prueba para uno de tus prompts y registra la tasa de aciertos antes y después de editarlo.
