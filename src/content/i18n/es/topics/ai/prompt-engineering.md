---
title: "Ingeniería de prompts"
summary: 'Un prompt es la instrucción que le das a un modelo. Prompts claros y específicos, con ejemplos y un formato de salida definido, dan resultados mucho mejores.'
---

## Sé claro, da ejemplos

```text
BAD prompt
  "Summarize this."

GOOD prompt (role, task, context, format, rules, examples)
  You are a support analyst for an online shop.

  Task: summarize the customer email below for the team.

  Rules:
  - Maximum 3 bullet points.
  - Include the order number if present, otherwise write "no order".
  - Do not invent facts. If something is unclear, say "unclear".

  Output format (JSON):
  {"summary": ["..."], "order": "...", "urgency": "low|medium|high"}

  Example
  Email: "My order 4412 arrived broken, I need a refund today!"
  Output: {"summary": ["Order arrived broken", "Wants refund"], "order": "4412", "urgency": "high"}

  Email:
  """
  {email_text}
  """

Other techniques
  - Think step by step for hard problems (let it reason before the final answer)
  - Break big tasks into smaller prompts
  - Test on many examples, change one thing at a time
```

```figure
type: layers
caption: "Partes de un prompt sólido."
items:
  - label: "Rol y tarea"
    note: "Quién es, qué hacer."
    icon: user
  - label: "Contexto"
    note: "Los datos que necesita."
    icon: file
  - label: "Reglas"
    note: "Qué hacer y qué no."
    icon: lock
  - label: "Formato"
    note: "Forma exacta de la respuesta."
    icon: code
  - label: "Ejemplos"
    note: "Muestra una buena salida."
    icon: check
```

```figure
type: flow
caption: "Mejora un prompt."
items:
  - label: "Escribe la v1"
    note: "Sé específico."
    icon: file
  - label: "Prueba con ejemplos"
    note: "Muchos, incluidos raros."
    icon: gear
  - label: "Lee los fallos"
    note: "¿Por qué falló?"
    icon: warning
  - label: "Cambia una cosa"
    note: "Y prueba otra vez."
    icon: check
```

## Errores comunes

- Instrucciones vagas como "hazlo mejor".
- Mezclar instrucciones y datos para que el modelo no los distinga. Usa delimitadores.
- Probar con un solo ejemplo y darlo por terminado.

## Pruébalo tú mismo

Toma un prompt vago tuyo, reescríbelo con rol, reglas y formato, y compara 5 salidas.
