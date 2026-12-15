---
title: "La mentalidad de seguridad"
summary: 'La seguridad empieza con una forma de pensar: ante cada función, pregunta cómo alguien podría abusar de ella. La mayoría de los ataques usan errores simples, no magia.'
---

## Piensa como el atacante, construye como el defensor

```text
Security mindset: ask "how could this be abused?" at every step

Feature: "Download my invoice at /invoices/1042"
Normal thinking : works for me, ship it.
Attacker thinking: what if I change 1042 to 1043? (someone else's invoice)
                   what if I send -1, a huge number, or text?
                   what if I call it 10,000 times per minute?
                   what if I am not logged in?

Habits
- Never trust input (forms, headers, cookies, files, URLs, even your own mobile app).
- Check permissions on the SERVER, every time.
- Give the least access that works.
- Fail closed: if unsure, deny.
- Assume one layer will fail; add another.
```

```figure
type: layers
caption: "Principios básicos."
items:
  - label: "Mínimo privilegio"
    note: "Solo el acceso necesario."
    icon: lock
  - label: "Defensa en profundidad"
    note: "Muchas capas, no un solo muro."
    icon: box
  - label: "Fallar cerrado"
    note: "Ante la duda, denegar."
    icon: warning
  - label: "Nunca confíes en la entrada"
    note: "Valida en el servidor."
    icon: check
```

```figure
type: compare
caption: "Dos formas de mirar una función."
columns:
  - title: "Solo constructor"
    items:
      - "¿Funciona?"
      - "Prueba el camino feliz"
      - "Los huecos quedan ocultos"
  - title: "Constructor y atacante"
    items:
      - "¿Se puede abusar?"
      - "Prueba entradas malas y roles"
      - "Los huecos se hallan pronto"
```

## Errores comunes

- Ocultar un botón y llamarlo protección. La URL sigue funcionando.
- "Nadie lo va a encontrar" no es seguridad.
- Añadir seguridad al final en vez de desde el inicio.

## Pruébalo tú mismo

Elige una función de tu app y escribe cinco formas de abusar de ella, y luego una defensa para cada una.
