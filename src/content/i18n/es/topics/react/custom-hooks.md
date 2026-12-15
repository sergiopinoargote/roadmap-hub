---
title: "Hooks personalizados"
summary: 'Un hook personalizado es tu propia función que reutiliza lógica con estado y efectos. Su nombre empieza con use.'
---

## Reutiliza lógica, no marcado

Cuando dos componentes necesitan el mismo estado y efecto, mueve ese código a una función llamada `useAlgo`. Cada componente obtiene su propia copia del estado.

```jsx
import { useEffect, useState } from 'react';

function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  return online;
}

function StatusBar() {
  const online = useOnlineStatus();
  return <p>{online ? 'Online' : 'Offline'}</p>;
}
```

```figure
type: flow
caption: "Antes y después."
items:
  - label: "Mismo código en 3 componentes"
    note: "Difícil de mantener sincronizado."
    icon: warning
  - label: "Muévelo a useOnlineStatus"
    note: "Un solo lugar."
    icon: code
  - label: "Llámalo donde quieras"
    note: "Cada uno tiene su estado."
    icon: check
```

```figure
type: compare
caption: "¿Componente o hook?"
columns:
  - title: "Componente"
    items:
      - "Devuelve JSX"
      - "Muestra algo"
      - "El nombre empieza con mayúscula"
  - title: "Hook personalizado"
    items:
      - "Devuelve valores o funciones"
      - "Comparte lógica"
      - "El nombre empieza con use"
```

## Reglas

- Llama a los hooks solo en el nivel superior de un componente u otro hook.
- Nómbralo `use...` para que las herramientas comprueben las reglas.
- Comparte lógica, no estado: dos componentes con un mismo hook no comparten valores.

## Errores comunes

- Extraer un hook para código usado una sola vez, antes de que haga falta.
- Llamar hooks dentro de `if` o bucles.
- Esperar que dos componentes compartan estado solo por usar el mismo hook.

## Pruébalo tú mismo

Escribe `useLocalStorage(key, initial)` que funcione como `useState` pero guarde el valor en `localStorage`.
