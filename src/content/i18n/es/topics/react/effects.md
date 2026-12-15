---
title: "Efectos"
summary: 'Un efecto ejecuta código después de que la pantalla se actualiza, para sincronizar tu componente con algo externo a React: temporizadores, el título de la página, un servidor.'
---

## Sincroniza con el mundo exterior

El render solo debe calcular qué mostrar. Todo lo demás, como iniciar un temporizador o cambiar `document.title`, va en `useEffect`.

```jsx
import { useEffect, useState } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);       // cleanup
  }, []);                                 // run once

  return <p>{time.toLocaleTimeString()}</p>;
}

function Title({ text }) {
  useEffect(() => {
    document.title = text;
  }, [text]);                             // run when text changes
  return null;
}
```

```figure
type: flow
caption: "Cuándo se ejecuta un efecto."
items:
  - label: "Render"
    note: "React dibuja la pantalla."
    icon: code
  - label: "El efecto corre"
    note: "Tu código hace su trabajo."
    icon: gear
  - label: "Un valor cambia"
    note: "Las dependencias difieren."
    icon: warning
  - label: "Limpieza y vuelve a correr"
    note: "Primero se deshace lo anterior."
    icon: check
```

```figure
type: compare
caption: "El array de dependencias."
columns:
  - title: "[]"
    items:
      - "Corre una vez, tras el primer render"
      - "Limpieza al quitarse"
      - "Para trabajo de preparación"
  - title: "[a, b]"
    items:
      - "Corre cuando a o b cambian"
      - "Limpieza antes de cada nueva ejecución"
      - "Para sincronizar valores"
```

## Errores comunes

- Olvidar la limpieza, y que se acumulen temporizadores y listeners.
- Dejar fuera del array de dependencias un valor que el efecto usa.
- Usar un efecto para algo que puedes calcular durante el render.

## Pruébalo tú mismo

Escribe un componente que escuche el evento `resize` de la ventana, muestre el ancho y quite el listener en la limpieza.
