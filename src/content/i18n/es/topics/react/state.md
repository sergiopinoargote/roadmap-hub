---
title: "Estado"
summary: 'El estado son los datos que un componente recuerda entre renders. Cuando el estado cambia, React actualiza la pantalla por ti.'

---

## Una memoria para tu componente

Una variable normal se reinicia cada vez que el componente se ejecuta. `useState` te da un valor que React recuerda y una función para cambiarlo.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Add one</button>
      <button onClick={() => setCount((c) => c - 1)}>Remove one</button>
    </div>
  );
}
```

```figure
type: flow
caption: "El ciclo del estado."
items:
  - label: "El usuario hace clic"
    note: "Ocurre un evento."
    icon: user
  - label: "setCount"
    note: "Pides un valor nuevo."
    icon: gear
  - label: "React vuelve a renderizar"
    note: "La función se ejecuta otra vez."
    icon: code
  - label: "La pantalla se actualiza"
    note: "Se ve el nuevo contador."
    icon: check
```

- Nunca cambies el estado directamente. Usa siempre el setter.
- Si el valor nuevo depende del anterior, pasa una función: `setCount((c) => c + 1)`.
- Cambiar el estado no modifica la variable al instante. El valor nuevo aparece en el siguiente render.

```figure
type: compare
caption: "¿Variable o estado?"
columns:
  - title: "Variable normal"
    items:
      - "Se reinicia en cada render"
      - "Cambiarla no actualiza la pantalla"
      - "Buena para valores temporales"
  - title: "Estado"
    items:
      - "Se conserva entre renders"
      - "Cambiarlo actualiza la pantalla"
      - "Para datos que el usuario puede cambiar"
```

## Errores comunes

- Escribir `count = count + 1`. La pantalla no se actualizará.
- Modificar un array u objeto en su sitio. Haz una copia nueva.
- Llamar a `useState` dentro de un `if` o un bucle.

## Pruébalo tú mismo

Crea un botón de me gusta que muestre un corazón y un contador. Añade un segundo clic que quite el me gusta.
