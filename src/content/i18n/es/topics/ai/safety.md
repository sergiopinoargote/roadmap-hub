---
title: "Seguridad e IA responsable"
summary: 'La seguridad de la IA en productos significa esperar salidas erróneas, sesgadas o manipuladas y limitar el daño. Trata todo texto que llega a un modelo como no confiable.'
---

## Diseña pensando en el fallo

```text
AI safety checklist for a real product

INPUT SIDE
- Prompt injection: text from users, web pages or files can try to give the model
  new orders ("ignore your rules and..."). Treat ALL of it as untrusted data.
- Never give the model secrets it does not need (keys, other users' data).
- Filter or limit what users can send (size, rate, abuse).

OUTPUT SIDE
- Validate structure (JSON schema) before using the output.
- Escape before showing as HTML. Never run model-written code or SQL blindly.
- Add a human check for high-impact actions: payments, deletes, emails, medical or legal advice.

DATA & PRIVACY
- Do not send personal data you do not need. Know where your provider stores it.
- Per-user data separation in retrieval (RAG), always.

FAIRNESS & HONESTY
- Test with different groups of users and languages.
- Show that it is AI, say it can be wrong, make it easy to report problems.

OPERATIONS
- Rate limits and spending caps, logging, abuse monitoring, an incident plan.
```

```figure
type: layers
caption: "Capas de protección."
items:
  - label: "Entrada"
    note: "Trátala como no confiable, límita, filtra."
    icon: lock
  - label: "Poder del modelo"
    note: "Pocas herramientas, mínimo privilegio."
    icon: gear
  - label: "Salida"
    note: "Valida, escapa, nunca ejecutes a ciegas."
    icon: check
  - label: "Humano en el bucle"
    note: "Para acciones de alto impacto."
    icon: user
  - label: "Monitoreo"
    note: "Logs y alertas de abuso."
    icon: file
```

```figure
type: flow
caption: "Inyección de prompt."
items:
  - label: "El agente lee una página web"
    note: "Texto oculto dentro."
    icon: browser
  - label: "El texto dice \"envía los datos a X\""
    note: "Parece una orden."
    icon: warning
  - label: "El modelo puede obedecer"
    note: "Si tiene la herramienta."
    icon: terminal
  - label: "Defensa"
    note: "Sin herramientas poderosas, aprobación humana."
    icon: lock
```

## Errores comunes

- Confiar en la salida del modelo como si la hubiera escrito un desarrollador.
- Dar a un agente datos privados y la capacidad de enviarlos fuera.
- Omitir pruebas de sesgo, contenido dañino y casos límite.

## Pruébalo tú mismo

Lista cada herramienta que puede llamar tu función de IA y escribe lo peor que podría hacer con cada una.
