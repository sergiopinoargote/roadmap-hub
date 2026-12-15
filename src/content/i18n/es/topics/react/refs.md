---
title: "Refs"
summary: 'Una ref guarda un valor que React recuerda pero no muestra. También es la forma de llegar a un elemento real del DOM, como un input.'
---

## Una caja que React no vigila

`useRef` te da un objeto con un campo, `.current`. Cambiarlo **no** vuelve a renderizar el componente.

```jsx
import { useRef } from 'react';

function SearchBox() {
  const inputRef = useRef(null);

  return (
    <>
      <input ref={inputRef} placeholder="Search" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}

function Stopwatch() {
  const idRef = useRef(null);       // remember a timer id without re-rendering
  function start() { idRef.current = setInterval(tick, 1000); }
  function stop() { clearInterval(idRef.current); }
  return <button onClick={start}>Start</button>;
}
```

```figure
type: compare
caption: "¿Estado o ref?"
columns:
  - title: "Estado"
    items:
      - "Se muestra en pantalla"
      - "Cambiarlo vuelve a renderizar"
      - "Para datos que ve el usuario"
  - title: "Ref"
    items:
      - "No se muestra en pantalla"
      - "Cambiarla no vuelve a renderizar"
      - "Para nodos del DOM e ids de temporizador"
```

```figure
type: flow
caption: "Enfocar un input con una ref."
items:
  - label: "ref={inputRef}"
    note: "Se une al input."
    icon: code
  - label: "React asigna current"
    note: "Apunta al elemento del DOM."
    icon: box
  - label: "inputRef.current.focus()"
    note: "Úsala en un manejador."
    icon: check
```

## Errores comunes

- Leer o escribir `ref.current` durante el render. Hazlo en manejadores o efectos.
- Usar una ref para datos que deben mostrarse. Usa estado.
- Usar refs para cambiar la página a mano cuando bastaría el estado.

## Pruébalo tú mismo

Añade un botón que desplace una lista larga hasta el final, usando una ref en el último elemento y `scrollIntoView()`.
