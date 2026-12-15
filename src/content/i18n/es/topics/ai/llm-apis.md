---
title: "Usar APIs de LLM"
summary: 'Una API de LLM permite que tu app envíe texto a un modelo y reciba texto. Llámala desde tu servidor, mantén la clave en secreto y planifica errores, límites y costo.'
---

## Un modelo como servicio web

```javascript
// Call an LLM API from your SERVER (never put the key in front-end code)
import Anthropic from '@anthropic-ai/sdk';
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const msg = await client.messages.create({
  model: process.env.MODEL_ID,            // set the current model name in config
  max_tokens: 500,                         // cap the answer (and the cost)
  system: 'You are a concise assistant for a recipe app.',
  messages: [{ role: 'user', content: 'Give me a 3-step omelette recipe.' }],
});
console.log(msg.content[0].text);

// Stream for a fast, responsive UI: show words as they arrive
// Handle errors: rate limit (429) -> retry with backoff; timeouts; empty answers
// Control cost: short prompts, caching, smaller models for easy tasks
// Safety: never trust model output blindly (validate JSON, escape before showing as HTML)
```

```figure
type: flow
caption: "Camino de la petición."
items:
  - label: "Navegador"
    note: "El usuario escribe."
    icon: browser
  - label: "Tu servidor"
    note: "Añade clave y reglas."
    icon: server
  - label: "API del LLM"
    note: "El modelo responde."
    icon: cloud
  - label: "Tu servidor"
    note: "Valida la salida."
    icon: check
  - label: "Navegador"
    note: "La muestra."
    icon: browser
```

```figure
type: layers
caption: "Cosas que gestionar."
items:
  - label: "Costo"
    note: "Tokens de entrada y salida."
    icon: gear
  - label: "Latencia"
    note: "Haz streaming de la respuesta."
    icon: gear
  - label: "Límites"
    note: "Reintenta con backoff en 429."
    icon: warning
  - label: "Seguridad"
    note: "Valida lo que vuelve."
    icon: lock
```

## Errores comunes

- Poner la clave de la API en código de frontend.
- Sin límite `max_tokens` ni límites de gasto por usuario.
- Mostrar la salida del modelo como HTML sin escapar.

## Pruébalo tú mismo

Crea una ruta de servidor pequeña que reciba una pregunta y devuelva la respuesta del modelo, con timeout de 30 segundos.
