---
title: "Ajuste fino"
summary: 'El fine-tuning continúa entrenando un modelo con tus propios ejemplos para que adopte un estilo, formato o habilidad. Prueba primero con prompts y RAG.'
---

## Enseña tu patrón a un modelo

```json
# Fine-tuning data: many examples of the behavior you want (JSON Lines)
{"messages":[
  {"role":"system","content":"You write product titles in our brand style."},
  {"role":"user","content":"Blue cotton t-shirt, men, size L"},
  {"role":"assistant","content":"Classic Blue Tee | 100% Cotton | Men's L"}]}
{"messages":[ ... another example ... ]}

# Rules of thumb
# - Try prompting and RAG first. They are cheaper and faster to change.
# - Quality beats quantity: a few hundred clean, consistent examples can be enough.
# - Hold out some examples to test on.
# - LoRA / QLoRA trains small add-on weights, so it needs far less GPU memory.

# Workflow
# 1. Define the task and a test set  2. Baseline with prompting
# 3. Prepare data  4. Train (provider API or LoRA on your GPU)
# 5. Evaluate against the baseline  6. Deploy and monitor
```

```figure
type: flow
caption: "Flujo de fine-tuning."
items:
  - label: "Define tarea y pruebas"
    note: "¿Qué es el éxito?"
    icon: check
  - label: "Línea base"
    note: "Prueba un prompt primero."
    icon: file
  - label: "Prepara datos"
    note: "Ejemplos limpios."
    icon: database
  - label: "Entrena"
    note: "LoRA o API del proveedor."
    icon: gear
  - label: "Evalúa"
    note: "¿Supera la línea base?"
    icon: check
```

```figure
type: compare
caption: "Cuándo ayuda."
columns:
  - title: "Buenas razones"
    items:
      - "Estilo o formato consistente"
      - "Prompts cortos a gran volumen"
      - "Tarea estrecha y especializada"
  - title: "Razones débiles"
    items:
      - "Enseñar datos nuevos (usa RAG)"
      - "Arreglar un mal prompt"
      - "Tener muy pocos ejemplos"
```

## Errores comunes

- Hacer fine-tuning antes de probar un buen prompt.
- Ejemplos de entrenamiento ruidosos o inconsistentes.
- Sin conjunto de prueba reservado, y sin prueba de que mejoró.

## Pruébalo tú mismo

Escribe 20 ejemplos de entrada y salida para una tarea estrecha y prueba antes una línea base solo con prompt.
