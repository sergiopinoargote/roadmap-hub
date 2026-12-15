---
title: "Modelos de lenguaje grandes"
summary: 'Un modelo de lenguaje grande (LLM) es un transformer entrenado con enormes cantidades de texto para predecir el siguiente token. De esa única habilidad salen escribir, programar, resumir y responder.'
---

## Un muy buen predictor de la siguiente palabra

```text
How an LLM writes

Prompt:   "The capital of France is"
Tokens:   [The] [ capital] [ of] [ France] [ is]
Model:    scores for the next token ->  " Paris" 92%   " a" 3%   " the" 1% ...
Pick one: " Paris"   (temperature controls how adventurous the pick is)
Repeat:   "The capital of France is Paris"  ->  next: "." -> next: end

Temperature
  0.0  almost always the top choice: stable, good for facts and code
  0.7  some variety: good for writing and ideas
  1.5  wild and often nonsense

Key facts
  - It predicts text, so it can sound sure and still be wrong (hallucination).
  - It knows only what was in its training data, up to a cutoff date.
  - It sees only the context window you give it: past that, it forgets.
  - Cost and speed are counted in tokens.
```

```figure
type: flow
caption: "Etapas de entrenamiento."
items:
  - label: "Preentrenamiento"
    note: "Predecir texto de la web, libros, código."
    icon: database
  - label: "Ajuste por instrucciones"
    note: "Aprende a seguir peticiones."
    icon: gear
  - label: "Alineación"
    note: "Prefiere respuestas útiles y seguras."
    icon: check
  - label: "Tú lo usas"
    note: "Entra un prompt, sale texto."
    icon: terminal
```

```figure
type: layers
caption: "Fortalezas y límites."
items:
  - label: "Bueno en"
    note: "Lenguaje, resúmenes, código, lluvia de ideas."
    icon: check
  - label: "Débil en"
    note: "Datos exactos, mates sin herramientas, noticias recientes."
    icon: warning
  - label: "Riesgo"
    note: "Respuestas erróneas con seguridad."
    icon: warning
  - label: "Ayuda"
    note: "Da contexto, usa herramientas, verifica."
    icon: gear
```

## Errores comunes

- Tratar la salida como verdadera sin comprobar.
- Pegar datos privados en herramientas que no controlas.
- Esperar que conozca los datos de tu empresa. Debes dárselos (mira RAG).

## Pruébalo tú mismo

Haz la misma pregunta varias veces con temperatura baja y alta y compara las respuestas.
