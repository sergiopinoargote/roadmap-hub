---
title: "Gestión de errores"
summary: 'Los errores ocurrirán. try, catch y throw permiten que tu programa falle con elegancia y diga algo útil al usuario.'
---

## Atrápalo, no te caigas

Envuelve el código arriesgado en `try`. Si lanza un error, JavaScript salta a `catch` y tu programa sigue funcionando.

```js
try {
  const data = JSON.parse('{ not valid json');
  console.log(data);
} catch (error) {
  console.error('Bad JSON:', error.message);
} finally {
  console.log('Always runs');
}
```

```figure
type: flow
caption: "Qué pasa cuando se lanza un error."
items:
  - label: "try"
    note: "Se ejecuta el código arriesgado."
    icon: code
  - label: "Error lanzado"
    note: "El flujo normal se detiene."
    icon: warning
  - label: "catch"
    note: "Tú lo manejas."
    icon: check
  - label: "finally"
    note: "La limpieza siempre se ejecuta."
    icon: gear
```

## Lanza tus propios errores

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function checkAge(age) {
  if (age < 0) throw new ValidationError('Age cannot be negative', 'age');
  return age;
}

try {
  checkAge(-1);
} catch (e) {
  if (e instanceof ValidationError) console.log(e.field, e.message);
  else throw e;   // not ours: pass it on
}
```

```figure
type: compare
caption: "¿Fallo silencioso o error claro?"
columns:
  - title: "Fallo silencioso"
    items:
      - "Devuelve undefined"
      - "El fallo aparece lejos"
      - "Difícil de depurar"
  - title: "Error claro"
    items:
      - "Lanza con un mensaje"
      - "Falla en la causa"
      - "Fácil de arreglar"
```

## Errores comunes

- Un `catch` vacío que esconde problemas. Al menos registra el error.
- Lanzar textos. Lanza objetos `Error` para obtener la traza.
- Usar `try...catch` con código asíncrono sin `await`. No puede atraparlo.

## Pruébalo tú mismo

Escribe `parseAge(text)` que lance un error cuando el texto no sea un número entre 0 y 120. Llámala dentro de `try...catch` y muestra un mensaje amable.
